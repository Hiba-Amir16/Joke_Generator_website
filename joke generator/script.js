async function fetchJoke() {
    const jokeBox = document.getElementById('joke');
    const setup = document.getElementById('setup');
    const punchline = document.getElementById('punchline');
    setup.textContent = 'Loading...';
    punchline.textContent = '';
    try {
        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        const data = await response.json();
        setup.textContent = data.setup;
        punchline.textContent = data.punchline;
    } catch (error) {
        setup.textContent = 'Oops! Could not fetch a joke.';
        punchline.textContent = '';
    }
}

document.getElementById('new-joke').addEventListener('click', fetchJoke);
window.onload = fetchJoke;
