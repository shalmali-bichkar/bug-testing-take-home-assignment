const request = require("supertest");
const app = require("../src/app");
const taskService = require("../src/services/taskService");

describe("Tasks API Integration Tests", () => {
  beforeEach(() => {
    taskService._reset();
  });

  test("GET /tasks returns all tasks", async () => {
    taskService.create({ title: "A" });

    const res = await request(app).get("/tasks");

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(1);
  });

  test("GET /tasks?status=done filters tasks", async () => {
    taskService.create({ title: "A", status: "todo" });
    taskService.create({ title: "B", status: "done" });

    const res = await request(app).get("/tasks?status=done");

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(1);
  });

  test("GET /tasks?page=1&limit=2 paginates", async () => {
    taskService.create({ title: "1" });
    taskService.create({ title: "2" });
    taskService.create({ title: "3" });

    const res = await request(app).get("/tasks?page=1&limit=2");

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(2);
  });

  test("POST /tasks creates task", async () => {
    const res = await request(app)
      .post("/tasks")
      .send({ title: "New Task" });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe("New Task");
  });

  test("POST /tasks invalid body returns 400", async () => {
    const res = await request(app)
      .post("/tasks")
      .send({});

    expect(res.statusCode).toBe(400);
  });

  test("PUT /tasks/:id updates task", async () => {
    const task = taskService.create({ title: "Old" });

    const res = await request(app)
      .put(`/tasks/${task.id}`)
      .send({ title: "Updated" });

    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe("Updated");
  });

  test("PUT /tasks/:id returns 404", async () => {
    const res = await request(app)
      .put("/tasks/bad-id")
      .send({ title: "X" });

    expect(res.statusCode).toBe(404);
  });

  test("DELETE /tasks/:id deletes task", async () => {
    const task = taskService.create({ title: "Delete" });

    const res = await request(app)
      .delete(`/tasks/${task.id}`);

    expect(res.statusCode).toBe(204);
  });

  test("DELETE /tasks/:id returns 404", async () => {
    const res = await request(app)
      .delete("/tasks/bad-id");

    expect(res.statusCode).toBe(404);
  });

  test("PATCH /tasks/:id/complete completes task", async () => {
    const task = taskService.create({ title: "Do it" });

    const res = await request(app)
      .patch(`/tasks/${task.id}/complete`);

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("done");
  });

  test("PATCH /tasks/:id/complete returns 404", async () => {
    const res = await request(app)
      .patch("/tasks/bad-id/complete");

    expect(res.statusCode).toBe(404);
  });

  test("GET /tasks/stats returns stats", async () => {
    taskService.create({ title: "A", status: "todo" });

    const res = await request(app).get("/tasks/stats");

    expect(res.statusCode).toBe(200);
    expect(res.body.todo).toBe(1);
  });

  test("PATCH /tasks/:id/assign assigns task", async () => {
    const task = taskService.create({ title: "Task A" });

    const res = await request(app)
      .patch(`/tasks/${task.id}/assign`)
      .send({ assignee: "John" });

    expect(res.statusCode).toBe(200);
    expect(res.body.assignee).toBe("John");
  });

  test("PATCH /tasks/:id/assign returns 404", async () => {
    const res = await request(app)
      .patch("/tasks/bad-id/assign")
      .send({ assignee: "John" });

    expect(res.statusCode).toBe(404);
  });

  test("PATCH /tasks/:id/assign validates input", async () => {
    const task = taskService.create({ title: "Task A" });

    const res = await request(app)
      .patch(`/tasks/${task.id}/assign`)
      .send({ assignee: "" });

    expect(res.statusCode).toBe(400);
  });
});