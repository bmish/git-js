import { GitError } from './git-error';

/**
 * The `TaskConfigurationError` is thrown when a command was incorrectly
 * configured. An error of this kind means that no attempt was made to
 * run your command through the underlying `git` binary.
 *
 * Check the `.message` property for more detail on why your configuration
 * resulted in an error, some errors also have an `.explanation` of why and
 * how to change the command.
 */
export class TaskConfigurationError extends GitError {
   declare readonly explanation?: string;

   constructor(message?: string, explanation?: string) {
      super(undefined, message);
      if (explanation) {
         Object.assign(this, { explanation });
      }
   }
}
