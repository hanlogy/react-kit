// NOTE: We try to keep ErrorCode naming consistent with AWS exceptions.
export type BaseErrorCode =
  | 'unknown'
  | 'forbidden'
  | 'unauthorized'
  | 'notFound'
  | 'notImplemented'
  // @aws-sdk/client-cognito-identity-provider: UsernameExistsException
  | 'usernameExists'
  // @aws-sdk/client-cognito-identity-provider: UserNotConfirmedException
  | 'userNotConfirmed'
  // @aws-sdk/client-cognito-identity-provider: UserNotFoundException
  | 'userNotFound'
  // @aws-sdk/client-cognito-identity-provider: NotAuthorizedException
  | 'notAuthorized'
  // @aws-sdk/client-cognito-identity-provider: InvalidPasswordException
  | 'invalidPassword'
  // @aws-sdk/client-cognito-identity-provider: PasswordResetRequiredException
  | 'passwordResetRequired'
  // @aws-sdk/client-cognito-identity-provider: LimitExceededException
  | 'limitExceeded'
  // @aws-sdk/client-cognito-identity-provider: CodeMismatchException
  | 'codeMismatch'
  // @aws-sdk/client-cognito-identity-provider: ExpiredCodeException
  | 'expiredCode'
  // @aws-sdk/client-cognito-identity-provider: CodeDeliveryFailureException
  | 'codeDeliveryFailure'
  // @aws-sdk/client-cognito-identity-provider: InvalidParameterException
  | 'tooManyRequests';

export type ErrorCode = BaseErrorCode | (string & {});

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
