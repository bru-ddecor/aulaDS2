describe('JSONPlaceholder API - Teste de atualização parcial de comentários', () => {
  it('Altera somente o campo enviado no PATCH', () => {
    const alteracoes = { body: 'Texto atualizado para o teste de PATCH' }

    // Busco o comentário antes do PATCH para comparar os campos que não enviei.
    cy.request('GET', '/comments/1').then(({ body: original }) => {
      expect(original.body).not.to.eq(alteracoes.body)

      cy.request('PATCH', '/comments/1', alteracoes).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.deep.eq({ ...original, ...alteracoes })
      })
    })
  })
})
