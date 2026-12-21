window.QUIZ_UNITS = [];
window.QUIZ_CARDS = [];

window.registerQuizUnit = function (unitMeta, cards) {
  window.QUIZ_UNITS.push(unitMeta);
  cards.forEach((c) => {
    c.unitId = unitMeta.id;
    window.QUIZ_CARDS.push(c);
  });
};
