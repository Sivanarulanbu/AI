from django.shortcuts import render
from rest_framework import generics, viewsets, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.contrib.auth.models import User
from .models import Conversation, Message
from .serializers import UserSerializer, ConversationSerializer, MessageSerializer
import openai
import os
from dotenv import load_dotenv

# Create your views here.

load_dotenv()
openai.api_key = os.getenv("OPENAI_API_KEY")

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

class ConversationViewSet(viewsets.ModelViewSet):
    serializer_class = ConversationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Conversation.objects.filter(user=self.request.user).order_by('-updated_at')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class ChatView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        content = request.data.get('content')
        conversation_id = request.data.get('conversation_id')

        if not content:
            return Response({"error": "Content is required"}, status=status.HTTP_400_BAD_REQUEST)

        # Get or create conversation
        if conversation_id:
            conversation = Conversation.objects.get(id=conversation_id, user=request.user)
        else:
            conversation = Conversation.objects.create(user=request.user, title=content[:30] + "...")

        # Save user message
        Message.objects.create(conversation=conversation, role='user', content=content)

        # Get chat history for AI context
        history = Message.objects.filter(conversation=conversation).order_by('created_at')
        messages = [{"role": msg.role, "content": msg.content} for msg in history]

        try:
            # AI Inference (Placeholder for OpenAI or local model)
            # If no API key, return a mock response
            if not openai.api_key:
                ai_response = f"I am your AI Assistant. You said: '{content}'. (Please set OPENAI_API_KEY in .env for real responses)"
            else:
                response = openai.ChatCompletion.create(
                    model="gpt-3.5-turbo",
                    messages=messages
                )
                ai_response = response.choices[0].message.content

            # Save assistant message
            Message.objects.create(conversation=conversation, role='assistant', content=ai_response)

            return Response({
                "conversation_id": conversation.id,
                "ai_response": ai_response
            })

        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
