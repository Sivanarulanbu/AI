from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from django.contrib.auth.models import User
from .models import Conversation, Message, Feedback
from .serializers import UserSerializer, ConversationSerializer, MessageSerializer, FeedbackSerializer
import time

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.AllowAny]

class ConversationViewSet(viewsets.ModelViewSet):
    queryset = Conversation.objects.all()
    serializer_class = ConversationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return self.queryset.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=False, methods=['post'])
    def chat(self, request):
        message_content = request.data.get('message')
        conversation_id = request.data.get('conversation_id')
        
        if not message_content:
            return Response({'error': 'Message is required'}, status=status.Status_400_BAD_REQUEST)

        # Create or Get conversation
        if conversation_id:
            try:
                conversation = Conversation.objects.get(id=conversation_id, user=request.user)
            except Conversation.DoesNotExist:
                return Response({'error': 'Conversation not found'}, status=status.Status_404_NOT_FOUND)
        else:
            conversation = Conversation.objects.create(user=request.user, title=message_content[:50])

        # Save user message
        Message.objects.create(conversation=conversation, role='user', content=message_content)

        # Mock AI Response (in a real app, you'd call an LLM here)
        ai_reply = f"I received your message: '{message_content}'. This is a simulated AI response from your Django backend."
        
        # Save assistant message
        assistant_message = Message.objects.create(conversation=conversation, role='assistant', content=ai_reply)

        return Response({
            'reply': ai_reply,
            'conversation_id': conversation.id,
            'message_id': assistant_message.id
        })

class FeedbackViewSet(viewsets.ModelViewSet):
    queryset = Feedback.objects.all()
    serializer_class = FeedbackSerializer
    permission_classes = [permissions.IsAuthenticated]
