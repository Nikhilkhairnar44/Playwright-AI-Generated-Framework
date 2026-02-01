import { Given } from '@cucumber/cucumber';
import { CustomWorld } from '../../utils/world';

Given('application health endpoint is available', async function (this: CustomWorld) {
  const response = await this.apiContext.get('/login');
  if (response.status() !== 200) {
    throw new Error('Application is not reachable');
  }
});
