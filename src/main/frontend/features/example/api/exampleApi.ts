import { ExampleService } from 'Frontend/generated/endpoints';
import type ExampleDto from 'Frontend/generated/com/example/app/modules/example/ExampleDto';
import type GreetingRequest from 'Frontend/generated/com/example/app/modules/example/GreetingRequest';

export async function fetchExamples(): Promise<ExampleDto[]> {
  return ExampleService.listExamples();
}

export async function callSayHello(name: string): Promise<string> {
  return ExampleService.sayHello(name);
}

export async function createGreeting(payload: GreetingRequest): Promise<ExampleDto> {
  return ExampleService.submitGreeting(payload);
}
