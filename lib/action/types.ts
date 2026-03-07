// NOTE: We try to keep ErrorCode naming consistent with AWS exceptions,
// such as:
// CodeMismatchException
// NotAuthorizedException
// UsernameExistsException
export type ErrorCode =
  | 'unknown'
  | 'forbidden'
  | 'unauthorized'
  | 'notFound'
  | 'notImplemented'
  | 'usernameExists'
  | 'codeMismatch'
  | 'notAuthorized'
  | 'userNotConfirmed'
  | 'userNotFound';

// Action response
export interface ActionSuccess<SuccessDataT = undefined> {
  readonly success: true;
  readonly data: SuccessDataT;
  readonly error?: undefined;
}

export interface ActionFailure<ErrorDataT = undefined> {
  readonly success: false;
  readonly data?: undefined;
  readonly error: {
    code: ErrorCode;
    data: ErrorDataT;
    message?: string | undefined;
  };
}

export type ActionResponse<SuccessDataT = undefined, ErrorDataT = undefined> =
  | ActionSuccess<SuccessDataT>
  | ActionFailure<ErrorDataT>;
