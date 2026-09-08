function clickSubmit(params) {
  console.log(this.email.value);
  var msg = `
  ID: ${this.email.value}
  Password: ${this.password.value}`;

  alert(msg);
}

function clicker(el) {
  var msg = `${el.dataset.name} Click.`;
  alert(msg);
}
