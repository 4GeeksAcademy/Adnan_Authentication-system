import click
from api.models import db, User

"""
In this file, you can add as many commands as you want using the @app.cli.command decorator
Flask commands are useful to run cronjobs or tasks outside of the API but still in integration
with your database.
"""

def setup_commands(app):

    """
    Example command "insert-test-users" that you can run from the command line:
    $ flask insert-test-users 5
    Note: 5 is the number of users to add
    """
    @app.cli.command("insert-test-users")
    @click.argument("count")
    def insert_test_users(count):
        print("Creating test users")

        try:
            count_int = int(count)
        except ValueError:
            count_int = 5

        for x in range(1, count_int + 1):
            email = f"test_user{x}@test.com"

            # prevent duplicates if command is run multiple times
            existing = User.query.filter_by(email=email).first()
            if existing:
                print("User:", email, "already exists. Skipping.")
                continue

            user = User()
            user.email = email
            user.set_password("123456")  # ✅ hashed password
            user.is_active = True

            db.session.add(user)
            db.session.commit()
            print("User:", user.email, "created.")

        print("All test users created")

    @app.cli.command("insert-test-data")
    def insert_test_data():
        pass
