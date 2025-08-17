// Mock console.log
global.console = {
    ...console,
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    log: jest.fn()
};
