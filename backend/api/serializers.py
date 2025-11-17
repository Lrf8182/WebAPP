from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Note


#Converts incoming JSON data (like a username and password from an API request) into a new Django User object. Converts a User object from your database into JSON data that can be sent back in an API response.
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'password']
        extra_kwargs = {'password': {'write_only': True}}
    
    def create(self, validated_data: dict) -> User:  #overrides the default creation method
        user: User = User.objects.create_user(**validated_data)  
        return user  #This returns the newly created user object, which the serializer will then turn into JSON (containing just the id and username) for the API response.

class NoteSerializer(serializers.ModelSerializer):
    class Meta:
        model=Note
        fields=['id','title','content','created_at','author']
        extra_kwargs = {'author': {'read_only': True}}  # It means the API will include this field when it sends data to the client. But the client cannot set or change this field when it sends data to the API (to create or update a note).
        #its read only to the user(client side) but not to the server side(API)  #The server should be responsible for setting the author field, usually by looking at which user is currently logged in and making the request.