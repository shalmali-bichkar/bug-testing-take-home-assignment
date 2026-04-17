

const taskService = require("../src/services/taskService");

describe("taskService Unit Tests", () => {
  beforeEach(() => {
    taskService._reset();
  });

  test("creates task with defaults", () => {
    const task = taskService.create({ title: "Learn Jest" });

    expect(task.id).toBeDefined();
    expect(task.title).toBe("Learn Jest");
    expect(task.status).toBe("todo");
    expect(task.priority).toBe("medium");
    expect(task.completedAt).toBeNull();
    expect(task.assignee).toBeNull();
  });

  test("returns all tasks", () => {
    taskService.create({ title: "A" });
    taskService.create({ title: "B" });

    expect(taskService.getAll().length).toBe(2);
  });

  test("finds task by id", () => {
    const task = taskService.create({ title: "Find" });

    expect(taskService.findById(task.id).title).toBe("Find");
  });

  test("filters by exact status", () => {
    taskService.create({ title: "A", status: "todo" });
    taskService.create({ title: "B", status: "done" });

    const result = taskService.getByStatus("done");

    expect(result.length).toBe(1);
    expect(result[0].status).toBe("done");
  });

  test("returns empty array for partial status match", () => {
    taskService.create({ title: "A", status: "in_progress" });

    const result = taskService.getByStatus("prog");

    expect(result.length).toBe(0);
  });

  test("paginates tasks", () => {
    taskService.create({ title: "1" });
    taskService.create({ title: "2" });
    taskService.create({ title: "3" });

    const page = taskService.getPaginated(1, 2);

    expect(page.length).toBe(2);
    expect(page[0].title).toBe("1");
  });

  test("updates task title", () => {
    const task = taskService.create({ title: "Old" });

    const updated = taskService.update(task.id, {
      title: "New",
    });

    expect(updated.title).toBe("New");
  });

  test("returns null on bad update id", () => {
    expect(taskService.update("bad", {})).toBeNull();
  });

  test("update should not allow id overwrite", () => {
    const task = taskService.create({ title: "A" });

    const updated = taskService.update(task.id, {
      id: "fake-id",
      title: "B",
    });

    expect(updated.id).toBe(task.id);
    expect(updated.title).toBe("B");
  });

  test("updating status to done sets completedAt", () => {
    const task = taskService.create({ title: "A" });

    const updated = taskService.update(task.id, {
      status: "done",
    });

    expect(updated.completedAt).toBeDefined();
  });

  test("changing completed task back to todo clears completedAt", () => {
    const task = taskService.create({ title: "A" });

    taskService.completeTask(task.id);

    const updated = taskService.update(task.id, {
      status: "todo",
    });

    expect(updated.completedAt).toBeNull();
  });

  test("removes task", () => {
    const task = taskService.create({ title: "Delete" });

    expect(taskService.remove(task.id)).toBe(true);
    expect(taskService.getAll().length).toBe(0);
  });

  test("returns false on missing delete", () => {
    expect(taskService.remove("bad")).toBe(false);
  });

  test("completes task", () => {
    const task = taskService.create({ title: "Finish" });

    const done = taskService.completeTask(task.id);

    expect(done.status).toBe("done");
    expect(done.completedAt).toBeDefined();
  });

  test("completeTask preserves priority", () => {
    const task = taskService.create({
      title: "Urgent",
      priority: "high",
    });

    const done = taskService.completeTask(task.id);

    expect(done.priority).toBe("high");
  });

  test("completeTask does not overwrite completedAt", () => {
    const task = taskService.create({ title: "A" });

    const first = taskService.completeTask(task.id);
    const second = taskService.completeTask(task.id);

    expect(second.completedAt).toBe(first.completedAt);
  });

  test("returns null when completing missing task", () => {
    expect(taskService.completeTask("bad")).toBeNull();
  });

  test("assignTask assigns user", () => {
    const task = taskService.create({ title: "A" });

    const updated = taskService.assignTask(task.id, "John");

    expect(updated.assignee).toBe("John");
  });

  test("assignTask returns null for bad id", () => {
    expect(taskService.assignTask("bad", "John")).toBeNull();
  });

  test("returns stats", () => {
    taskService.create({ title: "A", status: "todo" });
    taskService.create({ title: "B", status: "done" });

    const stats = taskService.getStats();

    expect(stats.todo).toBe(1);
    expect(stats.done).toBe(1);
    expect(stats.in_progress).toBe(0);
  });

  test("counts overdue tasks", () => {
    taskService.create({
      title: "Late",
      dueDate: "2020-01-01T00:00:00.000Z",
      status: "todo",
    });

    const stats = taskService.getStats();

    expect(stats.overdue).toBe(1);
  });
});