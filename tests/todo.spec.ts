import { test, expect } from './fixtures/todo.fixture';

test.describe('To-Do App', () => {

  test('adds a new to-do item', async ({ todoPage }) => {
    await todoPage.addTodo('Buy groceries');
    await expect(todoPage.todoItems).toHaveCount(1);
    expect(await todoPage.getTodoText(0)).toBe('Buy groceries');
  });

  test('adds multiple items', async ({ todoPage }) => {
    await todoPage.addTodo('Buy groceries');
    await todoPage.addTodo('Walk the dog');
    await todoPage.addTodo('Read a book');
    await expect(todoPage.todoItems).toHaveCount(3);
  });

  test('marks an item as complete', async ({ todoPage }) => {
    await todoPage.addTodo('Buy groceries');
    await todoPage.completeTodo(0);
    const itemText = todoPage.todoItems.nth(0).locator('.todo-text');
    await expect(itemText).toHaveClass(/done/);
  });

  test('deletes an item', async ({ todoPage }) => {
    await todoPage.addTodo('Wash the dishes');
    await todoPage.addTodo('Cook dinner');
    await todoPage.deleteTodo(0);
    await expect(todoPage.todoItems).toHaveCount(1);
    expect(await todoPage.getTodoText(0)).toBe('Cook dinner');
  });

  test('does not add an empty item', async ({ todoPage }) => {
    await todoPage.addButton.click();
    await expect(todoPage.todoItems).toHaveCount(0);
  });

});