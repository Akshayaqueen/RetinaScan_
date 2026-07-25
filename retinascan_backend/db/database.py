"""SQLAlchemy setup. The single `db` object is imported by schema.py and app.py."""

from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


def init_db(app):
    """Bind SQLAlchemy to the Flask app and create tables on first run."""
    db.init_app(app)
    with app.app_context():
        # Import models so their tables are registered before create_all().
        from db import schema  # noqa: F401
        db.create_all()
