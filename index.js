const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Ruta de comprobación rápida
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Adaptador REST activo' });
});

// 1. Buscar anime: GET /search?q=titulo
app.get('/search', async (req, res) => {
  const query = req.query.q;
  if (!query) return res.status(400).json({ results: [] });

  try {
    // AQUÍ conectas tu fuente de datos o API externa
    // Debe devolver: { results: [{ id: "string", title: "string" }] }
    res.json({
      results: [
        { id: 'demo-anime-1', title: `${query} (Demo)` }
      ]
    });
  } catch (err) {
    res.status(500).json({ results: [], error: err.message });
  }
});

// 2. Listar episodios: GET /episodes?id=animeId
app.get('/episodes', async (req, res) => {
  const animeId = req.query.id;
  if (!animeId) return res.status(400).json({ episodes: [] });

  try {
    // AQUÍ obtienes los episodios del animeId
    // Debe devolver: { episodes: [{ id: "string", number: 1, title: "string" }] }
    res.json({
      episodes: [
        { id: `${animeId}-ep-1`, number: 1, title: 'Episodio 1' }
      ]
    });
  } catch (err) {
    res.status(500).json({ episodes: [], error: err.message });
  }
});

// 3. Obtener enlace de vídeo y subtítulos: GET /sources?episodeId=epId&episode=1
app.get('/sources', async (req, res) => {
  const { episodeId, episode } = req.query;
  if (!episodeId) return res.status(400).json({ sources: [], subtitles: [] });

  try {
    // AQUÍ devuelves el enlace .m3u8 o .mp4 y los subtítulos ES/AR (.vtt)
    res.json({
      sources: [
        {
          url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
          quality: '1080p',
          isM3U8: true
        }
      ],
      subtitles: []
    });
  } catch (err) {
    res.status(500).json({ sources: [], subtitles: [], error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
