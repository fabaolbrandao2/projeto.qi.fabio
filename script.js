const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navegacao');

menuButton.addEventListener('click', () => {
	const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
	menuButton.setAttribute('aria-expanded', String(!isExpanded));
	menuButton.setAttribute('aria-label', isExpanded ? 'Abrir menu' : 'Fechar menu');
	navigation.classList.toggle('is-open', !isExpanded);
});

navigation.addEventListener('click', (event) => {
	if (event.target.closest('a')) {
		menuButton.setAttribute('aria-expanded', 'false');
		menuButton.setAttribute('aria-label', 'Abrir menu');
		navigation.classList.remove('is-open');
	}
});

document.querySelector('#contact-form').addEventListener('submit', (event) => {
	event.preventDefault();
	const form = event.currentTarget;
	const data = new FormData(form);
	const subject = encodeURIComponent('Contato pelo site AromaPage');
	const body = encodeURIComponent(`Nome: ${data.get('nome')}\nE-mail: ${data.get('email')}\n\n${data.get('mensagem')}`);
	document.querySelector('#form-status').textContent = 'Abrindo seu aplicativo de e-mail para preparar a mensagem.';
	window.location.href = `mailto:?subject=${subject}&body=${body}`;
});

document.querySelector('#year').textContent = new Date().getFullYear();