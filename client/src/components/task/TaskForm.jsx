import { useState, useEffect } from 'react';
import { Input, Select } from '../ui/Input';
import { Button } from '../ui/Button';
import { validateTaskForm } from '../../utils/validators';
import { PRIORITIES, STATUSES, CATEGORIES } from '../../utils/priorityUtils';
import { format } from 'date-fns';

const DEFAULT_VALUES = {
  title: '',
  description: '',
  category: 'Other',
  priority: 'Medium',
  status: 'Pending',
  dueDate: '',
  userEmail: '',
  userName: '',
  reminderEnabled: false,
};

export function TaskForm({ initialValues = {}, onSubmit, onCancel, loading = false }) {
  const [values, setValues] = useState({ ...DEFAULT_VALUES, ...initialValues });
  const [errors, setErrors] = useState({});

  // Format incoming dueDate for date input
  useEffect(() => {
    if (initialValues.dueDate) {
      setValues((v) => ({
        ...v,
        ...initialValues,
        dueDate: format(new Date(initialValues.dueDate), 'yyyy-MM-dd'),
      }));
    }
  }, []);

  const set = (field) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [field]: val }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validateTaskForm(values);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Input
        id="task-title"
        label="Title *"
        value={values.title}
        onChange={set('title')}
        error={errors.title}
        placeholder="What needs to be done?"
        maxLength={150}
        autoFocus
      />

      <Input
        id="task-description"
        label="Description"
        as="textarea"
        value={values.description}
        onChange={set('description')}
        error={errors.description}
        placeholder="Add more details..."
        rows={3}
      />

      <div className="form-row">
        <Select
          id="task-category"
          label="Category"
          value={values.category}
          onChange={set('category')}
          options={CATEGORIES}
        />
        <Select
          id="task-priority"
          label="Priority"
          value={values.priority}
          onChange={set('priority')}
          options={PRIORITIES}
        />
      </div>

      <div className="form-row">
        <Select
          id="task-status"
          label="Status"
          value={values.status}
          onChange={set('status')}
          options={STATUSES}
        />
        <Input
          id="task-due-date"
          label="Due Date *"
          type="date"
          value={values.dueDate}
          onChange={set('dueDate')}
          error={errors.dueDate}
        />
      </div>

      <div className="form-row">
        <Input
          id="task-user-name"
          label="Your Name"
          value={values.userName}
          onChange={set('userName')}
          placeholder="Jane Smith"
        />
        <Input
          id="task-user-email"
          label="Email (for reminders)"
          type="email"
          value={values.userEmail}
          onChange={set('userEmail')}
          error={errors.userEmail}
          placeholder="jane@example.com"
        />
      </div>

      <label className="checkbox-wrapper" style={{ marginBottom: 24 }}>
        <input
          type="checkbox"
          checked={values.reminderEnabled}
          onChange={set('reminderEnabled')}
          id="task-reminder"
        />
        <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>
          Enable 24hr email reminder
        </span>
      </label>

      <div className="flex gap-3 justify-end">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" variant="primary" loading={loading}>
          {initialValues._id ? 'Save Changes' : 'Create Task'}
        </Button>
      </div>
    </form>
  );
}
