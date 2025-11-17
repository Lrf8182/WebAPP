from django.db import models
from django.contrib.auth.models import User
# Create your models here.


class Note(models.Model):
    title = models.CharField(max_length=100)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)  #when the note is first created.
    author = models.ForeignKey(User, on_delete=models.CASCADE,related_name="notes") # one user many notes, author is a column storeing user id, Its job is to connect a single Note object to a single User object.

    def __str__(self):
        return self.title
