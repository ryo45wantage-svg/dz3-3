describe("API: Управление пользователями", () => {
  let testUser;

  beforeEach(() => {
    const uniqueEmail = `user${Date.now()}@example.com`;
    const userData = {
      firstName: "Тестовый",
      surName: "Пользователь",
      email: uniqueEmail,
      password: "password123",
    };

    cy.createUser(userData).then((response) => {
      testUser = response.body;
    });
  });

  it("Создание пользователя", () => {
    expect(testUser).to.have.property("id");
    expect(testUser.firstName).to.eq("Тестовый");
  });

  it("Редактирование пользователя", () => {
    cy.request({
      method: "PUT",
      url: `/users/${testUser.id}`,
      qs: {
        firstName: "Новое Имя",
        surName: testUser.surName || "Пользователь",
        email: testUser.email || `user${Date.now()}@example.com`,
        password: "password123",
      },
    }).then((response) => {
      expect(response.status).to.eq(200);

      cy.request(`/users/${testUser.id}`).then((getResponse) => {
        expect(getResponse.body.firstName).to.eq("Новое Имя");
      });
    });
  });

  it("Удаление пользователя", () => {
    cy.deleteUser(testUser.id).then((response) => {
      expect(response.status).to.be.oneOf([200, 204]);
    });
  });
});
