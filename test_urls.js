const urls = [
    "https://g1.globo.com/pop-arte/musica/noticia/2023/11/29/spotify-divulga-artistas-mais-ouvidos-no-brasil-em-2023.ghtml",
    "https://tecnoblog.net/noticias/spotify-premium-aumento-de-preco-no-brasil/",
    "https://www.theverge.com/2023/11/29/23979803/spotify-wrapped-2023-year-in-review",
    "https://newsroom.spotify.com/2023-11-29/the-top-songs-artists-podcasts-and-listening-trends-of-2023/",
    "https://newsroom.spotify.com/2023-08-08/spotify-ai-dj-expands-globally/",
    "https://newsroom.spotify.com/2023-07-24/spotify-premium-prices-updating/",
    "https://newsroom.spotify.com/2024-02-06/spotify-reports-fourth-quarter-2023-earnings/",
    "https://newsroom.spotify.com/2023-02-22/spotify-debuts-a-new-ai-dj-right-in-your-pocket/",
    "https://newsroom.spotify.com/2023-11-29/2023-spotify-wrapped-campaign/",
    "https://newsroom.spotify.com/2023-11-09/spotify-audience-network-expands-into-new-markets/",
    "https://newsroom.spotify.com/2023-11-21/spotify-launches-audiobooks-in-the-us/",
    "https://blog.youtube/intl/pt-br/news-and-events/podcasts-no-youtube-music-disponiveis-no-brasil/",
    "https://www.deezer-blog.com/press/deezer-unveils-new-brand-identity/",
    "https://www.aboutamazon.com/news/entertainment/amazon-music-unlimited-price-increase"
];

async function test() {
    for (let u of urls) {
        try {
            let res = await fetch(u, { method: 'HEAD' });
            console.log(res.status + " " + u);
        } catch (e) {
            console.log("ERR " + u);
        }
    }
}
test();
