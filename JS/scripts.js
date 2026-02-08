// document.querySelector('.plus').onclick = function() {
//     document.querySelector('.answer-hide').classList.add('active');
// }

// document.querySelectorAll('.plus').forEach(plus => {
//     plus.addEventListener('click', () => {
//         const item = plus.closest('.questions-item');
//         const answer = item.querySelector('p');

//         answer.classList.toggle('answer-hide');
//         item.classList.toggle('question-show');
//     });
// });

document.querySelector('#plus1').onclick = function() {
    document.querySelector('#plus1').classList.toggle('close');
    document.querySelector('#info1').classList.toggle('answer-hide');
}

document.querySelector('#plus2').onclick = function() {
    document.querySelector('#plus2').classList.toggle('close');
    document.querySelector('#info2').classList.toggle('answer-hide');
}