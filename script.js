const publications = [
  {year:'2027', title:'Predicting the Ebola Virus Outbreak in Guinea by Combining Neural Network Models with a Deterministic Model', venue:'Book chapter', doi:'10.1007/978-3-032-18750-5_9'},
  {year:'2026', title:'Comparative Analysis of Intelligent Algorithms for the Failure Prediction in Industrial Systems', venue:'MJ Engineering Sciences', doi:'10.63156/mjes13'},
  {year:'2026', title:'Predicting the spread of Chikungunya using an ensemble regression approach: A case study of Chad, Brazil and Paraguay', venue:'MJ Mathematics & Computer Science', doi:'10.63156/mjmcs03'},
  {year:'2025', title:'A Variational Inference-Based LSTM-Enhanced Deep Neural Model for Sequential Recommendations', venue:'IEEE Access', doi:'10.1109/ACCESS.2025.3570636'},
  {year:'2025', title:'Comparative analysis of deep learning and machine learning techniques for forecasting new malaria cases in Cameroon’s Adamaoua region', venue:'Intelligence-Based Medicine', doi:'10.1016/j.ibmed.2025.100220'},
  {year:'2025', title:'IoT security approach based random distribution of communication frequency', venue:'MethodsX', doi:'10.1016/j.mex.2025.103465'},
  {year:'2025', title:'The Use of Aster data for carbonate and silicate minerals exploration in the North region of Cameroon using Spectral Angle Mapper', venue:'MJ Engineering Sciences', doi:'10.63156/mjes05'},
  {year:'2021', title:'Contribution to the Improvement of Cryptographic Protection Methods for Medical Images in DICOM Format through a Combination of Encryption Method', venue:'International Journal of Advanced Computer Science and Applications', doi:'10.14569/ijacsa.2021.0120433'}
];

const list = document.getElementById('publicationList');
publications.forEach(pub => {
  const article = document.createElement('article');
  article.className = 'publication reveal';
  article.innerHTML = `<span class="pub-year">${pub.year}</span><div><h3>${pub.title}</h3><p>${pub.venue}</p></div><a class="doi-link" href="https://doi.org/${pub.doi}" target="_blank" rel="noopener">Voir le DOI ↗</a>`;
  list.appendChild(article);
});

document.getElementById('year').textContent = new Date().getFullYear();
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => navLinks.classList.remove('open')));
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}
}), {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
