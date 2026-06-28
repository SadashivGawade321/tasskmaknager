/**
 * Client-side form validation for TaskForm.
 * Returns an errors object { field: errorMessage }
 */
export function validateTaskForm(values) {
  const errors = {};

  if (!values.title?.trim()) {
    errors.title = 'Title is required';
  } else if (values.title.length > 150) {
    errors.title = 'Title must be under 150 characters';
  }

  if (values.description && values.description.length > 2000) {
    errors.description = 'Description must be under 2000 characters';
  }

  if (!values.dueDate) {
    errors.dueDate = 'Due date is required';
  }

  if (values.userEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.userEmail)) {
    errors.userEmail = 'Invalid email address';
  }

  return errors;
}

export function isValidForm(errors) {
  return Object.keys(errors).length === 0;
}
