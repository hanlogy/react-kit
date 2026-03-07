import { toActionFailure, toActionSuccess } from '../../lib/action/helpers';

describe('toActionSuccess', () => {
  test('without data', () => {
    expect(toActionSuccess()).toStrictEqual({
      success: true,
      data: undefined,
    });
  });

  test('with object data', () => {
    expect(
      toActionSuccess({
        name: 'han',
      }),
    ).toStrictEqual({
      success: true,
      data: {
        name: 'han',
      },
    });
  });

  test('with undefined data', () => {
    expect(toActionSuccess(undefined)).toStrictEqual({
      success: true,
      data: undefined,
    });
  });
});

describe('toActionFailure', () => {
  test('without options', () => {
    expect(toActionFailure()).toStrictEqual({
      success: false,
      error: {
        code: 'unknown',
        message: undefined,
        data: undefined,
      },
    });
  });

  test('with code and message', () => {
    expect(
      toActionFailure({
        code: 'forbidden',
        message: 'Access denied',
      }),
    ).toStrictEqual({
      success: false,
      error: {
        code: 'forbidden',
        message: 'Access denied',
        data: undefined,
      },
    });
  });

  test('with data', () => {
    expect(
      toActionFailure({
        code: 'usernameExists',
        message: 'Username already exists',
        data: {
          field: 'username',
        },
      }),
    ).toStrictEqual({
      success: false,
      error: {
        code: 'usernameExists',
        message: 'Username already exists',
        data: {
          field: 'username',
        },
      },
    });
  });

  test('with data only', () => {
    expect(
      toActionFailure({
        data: {
          reason: 'unknown',
        },
      }),
    ).toStrictEqual({
      success: false,
      error: {
        code: 'unknown',
        message: undefined,
        data: {
          reason: 'unknown',
        },
      },
    });
  });
});
