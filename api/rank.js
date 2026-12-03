// Función serverless (Vercel) que consulta el rango de un jugador en la API oficial de Riot.
// Necesita la variable de entorno RIOT_API_KEY (https://developer.riotgames.com).
const REGIONS = {
  euw: ['euw1', 'europe'], eune: ['eun1', 'europe'], tr: ['tr1', 'europe'], ru: ['ru', 'europe'],
  na: ['na1', 'americas'], br: ['br1', 'americas'], lan: ['la1', 'americas'], las: ['la2', 'americas'],
  kr: ['kr', 'asia'], jp: ['jp1', 'asia'],
  oce: ['oc1', 'sea'], sg: ['sg2', 'sea'], ph: ['ph2', 'sea'], th: ['th2', 'sea'], tw: ['tw2', 'sea'], vn: ['vn2', 'sea'],
};

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');

  const key = process.env.RIOT_API_KEY;
  if (!key) return res.status(500).json({ error: 'Falta configurar RIOT_API_KEY en el servidor' });

  const { region = '', name = '', tag = '', queue = 'solo' } = req.query;
  const r = REGIONS[String(region).toLowerCase()];
  if (!r || !name || !tag) return res.status(400).json({ error: 'Parámetros no válidos' });

  const headers = { 'X-Riot-Token': key };
  try {
    const a = await fetch(
      `https://${r[1]}.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(name)}/${encodeURIComponent(tag)}`,
      { headers }
    );
    if (a.status === 404) return res.status(404).json({ error: 'Jugador no encontrado' });
    if (a.status === 429) return res.status(429).json({ error: 'Demasiadas consultas, prueba en un minuto' });
    if (!a.ok) return res.status(a.status).json({ error: `Error de Riot (${a.status}). ¿La clave ha caducado?` });
    const { puuid, gameName, tagLine } = await a.json();

    const l = await fetch(`https://${r[0]}.api.riotgames.com/lol/league/v4/entries/by-puuid/${puuid}`, { headers });
    if (l.status === 429) return res.status(429).json({ error: 'Demasiadas consultas, prueba en un minuto' });
    if (!l.ok) return res.status(l.status).json({ error: `Error de Riot (${l.status})` });
    const entries = await l.json();

    const wanted = queue === 'flex' ? 'RANKED_FLEX_SR' : 'RANKED_SOLO_5x5';
    const e = entries.find((x) => x.queueType === wanted);
    if (!e) return res.json({ name: gameName, tag: tagLine, unranked: true });
    return res.json({
      name: gameName, tag: tagLine,
      tier: e.tier, rank: e.rank, leaguePoints: e.leaguePoints, wins: e.wins, losses: e.losses,
    });
  } catch (err) {
    return res.status(502).json({ error: 'No se pudo contactar con Riot' });
  }
};
