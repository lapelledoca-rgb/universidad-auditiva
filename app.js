
const lessons = [
  {title: 'Claridad de propósito', audio: 'audio1.mp3', task: 'Escribe tu meta más importante en una hoja.'},
  {title: 'Visualiza tu meta', audio: 'audio2.mp3', task: 'Cierra los ojos y visualiza tu objetivo por 5 minutos.'},
  {title: 'Crea disciplina', audio: 'audio3.mp3', task: 'Define 3 hábitos diarios que te acerquen a tu meta.'},
  {title: 'Aprende de un mentor', audio: 'audio4.mp3', task: 'Busca un mentor o libro que te inspire y estudia 30 min.'},
  {title: 'Construye tu círculo', audio: 'audio5.mp3', task: 'Anota 3 personas con las que puedas crear un mastermind.'},
  {title: 'Persistencia', audio: 'audio6.mp3', task: 'Escribe una situación difícil y cómo la superarás.'},
  {title: 'Reflexión semanal', audio: 'audio7.mp3', task: 'Revisa tus avances y ajusta tu plan semanal.'},
];

const container = document.getElementById('lessons');
lessons.forEach((lesson, index) => {
  const div = document.createElement('div');
  div.className = 'lesson';
  div.innerHTML = `
    <h2>Día ${index+1}: ${lesson.title}</h2>
    <audio controls src="${lesson.audio}"></audio>
    <p>${lesson.task}</p>
    <button onclick="markCompleted(this)">Marcar como completada</button>
  `;
  container.appendChild(div);
});

function markCompleted(btn) {
  btn.classList.toggle('completed');
  btn.innerText = btn.classList.contains('completed') ? 'Completada' : 'Marcar como completada';
}
