"""
Management command to set up initial roles and an optional admin user.

Usage:
    python manage.py setup_roles
    python manage.py setup_roles --create-admin --admin-username=admin --admin-password=admin123 --admin-email=admin@example.com
"""

from django.core.management.base import BaseCommand
from django.contrib.auth.models import User, Group


class Command(BaseCommand):
    help = 'Create Admin and User groups, and optionally create an admin superuser.'

    def add_arguments(self, parser):
        parser.add_argument(
            '--create-admin',
            action='store_true',
            help='Create a default admin user.',
        )
        parser.add_argument(
            '--admin-username',
            type=str,
            default='admin',
            help='Username for the admin user (default: admin).',
        )
        parser.add_argument(
            '--admin-password',
            type=str,
            default='admin123',
            help='Password for the admin user (default: admin123).',
        )
        parser.add_argument(
            '--admin-email',
            type=str,
            default='admin@example.com',
            help='Email for the admin user (default: admin@example.com).',
        )

    def handle(self, *args, **options):
        # Create groups
        admin_group, created = Group.objects.get_or_create(name='Admin')
        if created:
            self.stdout.write(self.style.SUCCESS('Created "Admin" group.'))
        else:
            self.stdout.write('  "Admin" group already exists.')

        user_group, created = Group.objects.get_or_create(name='User')
        if created:
            self.stdout.write(self.style.SUCCESS('Created "User" group.'))
        else:
            self.stdout.write('  "User" group already exists.')

        # Optionally create admin user
        if options['create_admin']:
            username = options['admin_username']
            password = options['admin_password']
            email = options['admin_email']

            if User.objects.filter(username=username).exists():
                user = User.objects.get(username=username)
                self.stdout.write(f'  Admin user "{username}" already exists.')
            else:
                user = User.objects.create_superuser(
                    username=username,
                    email=email,
                    password=password,
                )
                self.stdout.write(self.style.SUCCESS(f'Created admin user "{username}".'))

            user.groups.add(admin_group)
            self.stdout.write(self.style.SUCCESS(f'Assigned "{username}" to Admin group.'))

        self.stdout.write(self.style.SUCCESS('\nRole setup complete!'))
