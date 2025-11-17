from django.shortcuts import render
from django.contrib.auth.models import User
from rest_framework import generics
from .serializers import UserSerializer, NoteSerializer
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import Note

class NoteListCreate(generics.ListCreateAPIView):
    serializer_class = NoteSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user=self.request.user  # in django to get the currently logged in user we use request.user
        return Note.objects.filter(author=user) 
    
    def perform_create(self, serializer):  #That serializer is an instance of your NoteSerializer. (对象)
        if serializer.is_valid():  
            serializer.save(author=self.request.user) 
        else:
            print(serializer.errors)
        
class NoteDelete(generics.DestroyAPIView):
   
    serializer_class = NoteSerializer
    permission_classes = [IsAuthenticated]
    

    def get_queryset(self):
        user=self.request.user  
        return Note.objects.filter(author=user)

class CreateUserView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer  #This is the critical link to your serializers.py file. It tells the view: "When you receive data (like a username and password in a POST request), use the UserSerializer to validate that data and create the new user."
    permission_classes = [AllowAny]  # Allow anyone to create a user























    ##How It All Works Together
#A new user sends a POST request to your API's /register/ URL (or whatever URL you link to this view). The request contains JSON like: {"username": "newuser", "password": "some_password"}.
#Your urls.py file directs that request to this CreateUserView.
#The view checks its permission_classes. It sees AllowAny, so it lets the request proceed.
#It uses the serializer_class (your UserSerializer) to process the incoming JSON.
#Your UserSerializer validates the data, runs its custom create method, and successfully creates a new User with a properly hashed password.
#The CreateUserView then sends a "201 Created" response back to the user, typically including the new user's id and username (as defined in your serializer's fields).
