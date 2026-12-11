describe('JSONPlaceholder API - Teste de atualização de comentários', () => {
  it('Atualização completa de um comentário', () => {
    const comentario = {
      postId: 2,
      id: 1,
      name: 'Nome atualizado',
      email: 'comentario@example.com',
      body: 'Texto atualizado para o teste de PUT'
    }

    cy.request('PUT', '/comments/1', comentario).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.deep.eq(comentario)
    })
  })
})
