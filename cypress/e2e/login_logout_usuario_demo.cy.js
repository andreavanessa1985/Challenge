describe('Login de usuario', () => {
  it('Automatizacion login de usuario', () => {
	
	cy.intercept('POST', '**/api/auth/login').as('loginRequest');
    cy.visit('https://giftitto-qa.vercel.app/login')
	
	const usuario = 'demo@giftitto.com';
	const pw = 'demo123';
	
	cy.get('input[type="email"]').type(usuario); //Completa el nombre de usuario.
	cy.get('input[type="password"]').type(pw); //Completa la contraseña.
	cy.get('button[type="submit"]').click(); //Click en boton de Login.
	cy.wait('@loginRequest').its('response.statusCode').should('eq', 200);
	
	cy.reload();
	
	cy.wait(5000);
	cy.contains('button', 'Cerrar sesión').click();
	
  })
})