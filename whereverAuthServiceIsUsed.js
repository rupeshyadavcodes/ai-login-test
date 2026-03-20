// whereverAuthServiceIsUsed.js

const authService = require('./authService');

authService.login(credentials)
  .then(res => { /* handle success */ })
  .catch(err => { /* handle error */ });
