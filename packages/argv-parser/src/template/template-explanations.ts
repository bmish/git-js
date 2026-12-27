/**
 * Explanations for the errors thrown by `templateArgv`: why the template was rejected and how to change it, so
 * that the error messages can be short.
 */

export const VALUE_BEFORE_DOUBLE_DASH =
   'git reads arguments that start with "-" as options unless they follow "--". Write the value after "--", use ' +
   '"--option=value" for the value of an option, or start a file path with "./".';

export const DOUBLE_DASH_IS_OPTION_VALUE =
   'The "--" follows an option that may take it as its value, so git may read the arguments after it as options. ' +
   'Write "--" after a non-option argument, use "--option=value" for the value of an option, or start a file ' +
   'path with "./".';

export const PATHSPEC_AFTER_OPTION =
   'A pathspec() is moved to the end of the command after "--", the option before it may take that "--" as its ' +
   'value. Write a non-option argument before the "--", or start a file path with "./".';

export const FORWARDED_ARGUMENTS =
   'This command passes the arguments after "--" to another git command, which reads those that start with "-" as ' +
   'options.';
