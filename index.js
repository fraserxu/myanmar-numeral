var NUMBERS_MY = ['၀', '၁', '၂', '၃', '၄', '၅', '၆', '၇', '၈', '၉'];

module.exports = function(numbers) {
  return numbers.toString().split('').map(function(d) {return NUMBERS_MY[d]}).join('');
}
