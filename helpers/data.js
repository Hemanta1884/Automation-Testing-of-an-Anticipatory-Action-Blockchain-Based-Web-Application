// Disposable data for registration specs (each run creates a NEW Pending vendor on dev).
const uniq = () => Date.now().toString().slice(-8) + Math.floor(Math.random() * 90 + 10);
// Phone field is numeric-only after the fixed +977 country code.
const phone = () => '98' + String(Math.floor(Math.random() * 1e8)).padStart(8, '0');

/** Full name must contain only letters and spaces (app validation), so no digits here. */
function vendor(extra = {}) {
  return {
    name: 'QA Auto Tester',
    username: `qa_auto_${uniq()}`,
    password: 'Qatest@123',
    phone: phone(),
    ...extra,
  };
}

module.exports = { uniq, phone, vendor };
