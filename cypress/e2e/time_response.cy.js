describe('Prueba de tiempo de respuesta', () => {

    it('Valida que el tiempo de respuesta sea menor a 2 segundos', () => {

        cy.request({
            method: 'GET',
            url: 'https://giftitto-qa.vercel.app/'
        }).then((response) => {

            cy.log(`Tiempo de respuesta: ${response.duration}ms`);

            expect(response.duration).to.be.lessThan(2000);

        });

    });

});