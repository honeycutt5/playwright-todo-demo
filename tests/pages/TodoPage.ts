import { Page, Locator } from '@playwright/test';

export class TodoPage {
  readonly page:       Page;
  readonly input:      Locator;
  readonly addButton:  Locator;
  readonly todoItems:  Locator;

  constructor(page: Page) {
    this.page      = page;
    this.input     = page.getByPlaceholder('Add a task...');
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.todoItems = page.getByTestId('todo-item');
  }

  async goto() {
    await this.page.goto('/');
  }

  async addTodo(text: string) {
    await this.input.fill(text);
    await this.addButton.click();
  }

  async completeTodo(index: number) {
    await this.todoItems.nth(index).getByRole('button', { name: '✓' }).click();
  }

  async deleteTodo(index: number) {
    await this.todoItems.nth(index).getByRole('button', { name: '✕' }).click();
  }

  async getTodoText(index: number): Promise<string> {
    return this.todoItems.nth(index).locator('.todo-text').innerText();
  }
}