from django.test import TestCase
from django.contrib.auth.models import User, Group
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase


class AccountTests(APITestCase):

    def setUp(self):
        # Create user and admin groups
        self.user_group, _ = Group.objects.get_or_create(name='User')
        self.admin_group, _ = Group.objects.get_or_create(name='Admin')

    def test_user_registration(self):
        """Test registration endpoint generates user and returns tokens."""
        url = reverse('auth-register')
        data = {
            'username': 'testuser',
            'email': 'testuser@example.com',
            'password': 'testpassword123',
            'first_name': 'Test',
            'last_name': 'User'
        }
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn('tokens', response.data)
        self.assertIn('access', response.data['tokens'])
        self.assertIn('refresh', response.data['tokens'])
        self.assertEqual(response.data['user']['username'], 'testuser')

        # Check group assignment
        user = User.objects.get(username='testuser')
        self.assertTrue(user.groups.filter(name='User').exists())

    def test_user_login(self):
        """Test login endpoint returns JWT access/refresh tokens."""
        # Create user
        user = User.objects.create_user(username='loginuser', password='loginpassword123')
        user.groups.add(self.user_group)

        url = reverse('auth-login')
        data = {
            'username': 'loginuser',
            'password': 'loginpassword123'
        }
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('access', response.data)
        self.assertIn('refresh', response.data)

    def test_token_refresh(self):
        """Test refresh token generates a new access token."""
        user = User.objects.create_user(username='refreshuser', password='refreshpassword123')
        
        # Login to get refresh token
        login_url = reverse('auth-login')
        login_response = self.client.post(login_url, {
            'username': 'refreshuser',
            'password': 'refreshpassword123'
        }, format='json')
        
        refresh_token = login_response.data['refresh']

        # Call refresh endpoint
        refresh_url = reverse('auth-refresh')
        response = self.client.post(refresh_url, {
            'refresh': refresh_token
        }, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('access', response.data)

    def test_profile_retrieval(self):
        """Test authenticated user can retrieve profile info."""
        user = User.objects.create_user(username='profileuser', password='profilepassword123')
        user.groups.add(self.user_group)
        
        # Login to get access token
        login_url = reverse('auth-login')
        login_response = self.client.post(login_url, {
            'username': 'profileuser',
            'password': 'profilepassword123'
        }, format='json')
        access_token = login_response.data['access']

        # Add auth header
        self.client.credentials(HTTP_AUTHORIZATION='Bearer ' + access_token)
        
        profile_url = reverse('auth-profile')
        response = self.client.get(profile_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['username'], 'profileuser')
        self.assertEqual(response.data['role'], 'User')
