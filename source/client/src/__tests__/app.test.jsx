
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App.jsx';
import { api } from '../api';

// Mock API requests
vi.mock('../api', () => ({
  api: vi.fn(),
}));

const mockUser = {
  name: 'Test User',
  email: 'test@example.com',
};

const mockTasks = [
  {
    _id: '1',
    title: 'Complete assignment',
    description: 'Finish React project',
    status: 'pending',
    priority: 'high',
    category: 'college',
    dueDate: null,
  },
  {
    _id: '2',
    title: 'Read documentation',
    description: 'Study testing tools',
    status: 'completed',
    priority: 'medium',
    category: 'personal',
    dueDate: null,
  },
  {
    _id: '3',
    title: 'Prepare presentation',
    description: 'Prepare slides',
    status: 'in-progress',
    priority: 'low',
    category: 'work',
    dueDate: null,
  },
];

function setupDashboard() {
  localStorage.setItem(
    'taskmate_session',
    JSON.stringify({
      user: mockUser,
      token: 'test-token',
    })
  );

  api.mockResolvedValue({ tasks: mockTasks });

  return render(<App />);
}

describe('TaskMate Application', () => {

  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  // LANDING PAGE TESTS

  it('renders the landing page', () => {
    render(<App />);

    expect(
      screen.getByText(/Less juggling/i)
    ).toBeInTheDocument();
  });

  it('navigates to registration screen', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole('button', { name: /Get started/i })
    );

    expect(
      screen.getByRole('heading', { name: /Create your account/i })
    ).toBeInTheDocument();
  });

  it('navigates to login screen', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole('button', { name: /^Log in$/i })
    );

    expect(
      screen.getByRole('heading', { name: /Good to see you again/i })
    ).toBeInTheDocument();
  });

  // AUTHENTICATION TESTS

  it('requires email and password for login', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole('button', { name: /^Log in$/i })
    );

    const submit = screen.getByRole('button', { name: /^Log in$/i });

    await user.click(submit);

    expect(
      screen.getByPlaceholderText('you@example.com')
    ).toBeInvalid();
  });

  it('validates minimum registration password length', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole('button', { name: /Get started/i })
    );

    await user.type(screen.getByPlaceholderText('Your name'), 'Test User');
    await user.type(screen.getByPlaceholderText('you@example.com'), 'test@example.com');
    await user.type(screen.getByPlaceholderText('At least 8 characters'), '123');

    expect(
      screen.getByPlaceholderText('At least 8 characters')
    ).toBeInvalid();
  });

  it('displays an API error when login fails', async () => {
    const user = userEvent.setup();

    api.mockRejectedValueOnce(new Error('Invalid credentials'));

    render(<App />);

    await user.click(
      screen.getByRole('button', { name: /^Log in$/i })
    );

    await user.type(screen.getByPlaceholderText('you@example.com'), 'wrong@example.com');
    await user.type(screen.getByPlaceholderText('Enter your password'), 'wrongpassword');

    await user.click(
      screen.getByRole('button', { name: /^Log in$/i })
    );

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Invalid credentials'
    );
  });

  it('logs in successfully and stores the session', async () => {
    const user = userEvent.setup();

    api.mockImplementation((url) => {
      if (url === '/auth/login') {
        return Promise.resolve({
          user: mockUser,
          token: 'test-token',
        });
      }

      if (url === '/tasks') {
        return Promise.resolve({ tasks: mockTasks });
      }
    });

    render(<App />);

    await user.click(
      screen.getByRole('button', { name: /^Log in$/i })
    );

    await user.type(screen.getByPlaceholderText('you@example.com'), mockUser.email);
    await user.type(screen.getByPlaceholderText('Enter your password'), 'password123');

    await user.click(
      screen.getByRole('button', { name: /^Log in$/i })
    );

    expect(
      await screen.findByText('My task dashboard.')
    ).toBeInTheDocument();

    const session = JSON.parse(
      localStorage.getItem('taskmate_session')
    );

    expect(session.token).toBe('test-token');
    expect(session.user.email).toBe(mockUser.email);
  });

  // DASHBOARD TESTS

  it('renders dashboard and user information', async () => {
    setupDashboard();

    expect(
      await screen.findByText('My task dashboard.')
    ).toBeInTheDocument();

    expect(screen.getByText(/Hello, Test/i)).toBeInTheDocument();
  });

  it('displays all tasks', async () => {
    setupDashboard();

    expect(
      await screen.findByText('Complete assignment')
    ).toBeInTheDocument();

    expect(
      await screen.findByText('Read documentation')
    ).toBeInTheDocument();
  });

  it('displays correct task statistics', async () => {
    setupDashboard();

    await screen.findByText('Complete assignment');

    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('filters tasks using search', async () => {
    const user = userEvent.setup();
    setupDashboard();

    await screen.findByText('Complete assignment');

    await user.type(
      screen.getByRole('textbox', { name: /Search tasks/i }),
      'documentation'
    );

    expect(screen.getByText('Read documentation')).toBeInTheDocument();
    expect(screen.queryByText('Complete assignment')).not.toBeInTheDocument();
  });

  it('filters tasks by status', async () => {
    const user = userEvent.setup();
    setupDashboard();

    await screen.findByText('Complete assignment');

    await user.click(screen.getByRole('button', { name: 'Completed' }));

    expect(screen.getByText('Read documentation')).toBeInTheDocument();
    expect(screen.queryByText('Complete assignment')).not.toBeInTheDocument();
  });

  it('filters tasks by category', async () => {
    const user = userEvent.setup();
    setupDashboard();

    await screen.findByText('Complete assignment');

    await user.click(screen.getByRole('button', { name: 'College' }));

    expect(screen.getByText('Complete assignment')).toBeInTheDocument();
    expect(screen.queryByText('Read documentation')).not.toBeInTheDocument();
  });

  // LOGOUT TEST

  it('logs out and clears the session', async () => {
    const user = userEvent.setup();
    setupDashboard();

    await user.findByText('Complete assignment');

    await user.click(screen.getByRole('button', { name: 'Log out' }));

    expect(localStorage.getItem('taskmate_session')).toBeNull();

    expect(
      screen.getByText(/Less juggling/i)
    ).toBeInTheDocument();
  });

});
