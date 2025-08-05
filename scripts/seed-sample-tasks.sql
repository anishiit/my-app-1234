-- Insert sample tasks for testing (these will be associated with the authenticated user)
-- Note: This script should be run after a user is authenticated

INSERT INTO tasks (user_id, title, description, status, priority, is_urgent) VALUES
  (auth.uid(), 'Complete project proposal', 'Write and submit the Q1 project proposal for the new client', 'pending', 'high', true),
  (auth.uid(), 'Review code changes', 'Review pull requests from the development team', 'in-progress', 'medium', false),
  (auth.uid(), 'Update documentation', 'Update API documentation with new endpoints', 'pending', 'low', false),
  (auth.uid(), 'Team meeting preparation', 'Prepare agenda and materials for weekly team meeting', 'completed', 'medium', false),
  (auth.uid(), 'Bug fix: Login issue', 'Fix the authentication bug reported by users', 'in-progress', 'high', true),
  (auth.uid(), 'Database optimization', 'Optimize slow queries in the user management system', 'pending', 'medium', false),
  (auth.uid(), 'Client presentation', 'Prepare slides for client presentation next week', 'pending', 'high', false),
  (auth.uid(), 'Code refactoring', 'Refactor legacy code in the payment module', 'completed', 'low', false);
