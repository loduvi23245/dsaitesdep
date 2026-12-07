export const config = {
  name: 'DEVSPACE',
  email: import.meta.env.VITE_CONTACT_EMAIL || '',
  donatePayUrl: import.meta.env.VITE_DONATEPAY_URL || 'https://donatepay.ru/don/1546942',
  operator: '[Укажите ФИО или наименование оператора]',
  operatorAddress: '[Укажите адрес оператора, если применимо]',
}
