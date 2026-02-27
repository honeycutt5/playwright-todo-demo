import { test as base } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

// Extend base test with a pre-navigated TodoPage instance
export const test = base.extend<{ todoPage: TodoPage }>({
  todoPage: async ({ page }, use) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();
    await use(todoPage);   // test runs here
    // teardown goes here if needed
  },
});

export { expect } from '@playwright/test';