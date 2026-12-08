// Kiểm và đổi dạng ngày hạn.
function isValidDate(text) {
  return !isNaN(Date.parse(text));
}

function toDisplay(text) {
  return new Date(text).toLocaleDateString('vi-VN');
}

module.exports = { isValidDate, toDisplay };
