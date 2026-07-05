from django.test import TestCase
from django.contrib.auth.models import User, Group
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase
from .models import Task


class TaskTests(APITestCase):

    def setUp(self):
        # Create groups
        self.user_group, _ = Group.objects.get_or_create(name='User')
        self.admin_group, _ = Group.objects.get_or_create(name='Admin')

        # Create regular users
        self.user1 = User.objects.create_user(username='user1', password='password123')
        self.user1.groups.add(self.user_group)

        self.user2 = User.objects.create_user(username='user2', password='password123')
        self.user2.groups.add(self.user_group)

        # Create admin user
        self.admin = User.objects.create_user(username='adminuser', password='password123')
        self.admin.groups.add(self.admin_group)

        # Create tasks
        self.task1 = Task.objects.create(title="User 1 Task", description="Owner is user1", owner=self.user1, priority="high")
        self.task2 = Task.objects.create(title="User 2 Task", description="Owner is user2", owner=self.user2, priority="low")

    def get_token(self, username, password):
        login_url = reverse('auth-login')
        res = self.client.post(login_url, {'username': username, 'password': password}, format='json')
        return res.data['access']

    def test_regular_user_lists_only_own_tasks(self):
        """Test a user can retrieve only tasks they own."""
        token = self.get_token('user1', 'password123')
        self.client.credentials(HTTP_AUTHORIZATION='Bearer ' + token)

        url = reverse('task-list')
        response = self.client.get(url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        # Check task length (paginated)
        self.assertEqual(response.data['count'], 1)
        self.assertEqual(response.data['results'][0]['title'], 'User 1 Task')

    def test_admin_user_lists_all_tasks(self):
        """Test an admin user can retrieve all tasks in the database."""
        token = self.get_token('adminuser', 'password123')
        self.client.credentials(HTTP_AUTHORIZATION='Bearer ' + token)

        url = reverse('task-list')
        response = self.client.get(url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['count'], 2)

    def test_create_task(self):
        """Test creating task automatically assigns current user as owner."""
        token = self.get_token('user1', 'password123')
        self.client.credentials(HTTP_AUTHORIZATION='Bearer ' + token)

        url = reverse('task-list')
        data = {
            'title': 'New Test Task',
            'description': 'Created via API',
            'priority': 'medium'
        }
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['owner'], self.user1.id)

    def test_user_cannot_access_other_task_detail(self):
        """Test regular user gets 404/403 for tasks they do not own."""
        token = self.get_token('user1', 'password123')
        self.client.credentials(HTTP_AUTHORIZATION='Bearer ' + token)

        # Retrieve user2's task
        url = reverse('task-detail', args=[self.task2.id])
        response = self.client.get(url)
        # DRF's ModelViewSet automatically filters queryset, so it returns 404 since it's not in user1's queryset
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_admin_can_access_any_task_detail(self):
        """Test admin can retrieve/update/delete any task detail."""
        token = self.get_token('adminuser', 'password123')
        self.client.credentials(HTTP_AUTHORIZATION='Bearer ' + token)

        # Retrieve user1's task
        url = reverse('task-detail', args=[self.task1.id])
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['title'], 'User 1 Task')

    def test_toggle_status_action(self):
        """Test custom toggle-status route works."""
        token = self.get_token('user1', 'password123')
        self.client.credentials(HTTP_AUTHORIZATION='Bearer ' + token)

        url = reverse('task-toggle-status', args=[self.task1.id])
        response = self.client.patch(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data['status'])

        # Check DB
        self.task1.refresh_from_db()
        self.assertTrue(self.task1.status)
