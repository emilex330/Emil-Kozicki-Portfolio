from django.conf import settings
from django.test import SimpleTestCase

from .serializers import ChatRequestSerializer


class ChatHistoryTests(SimpleTestCase):
    """Limits on the conversation history sent with each chat request."""

    def is_valid(self, role, length):
        serializer = ChatRequestSerializer(
            data={
                "message": "Tell me more",
                "history": [{"role": role, "content": "a" * length}],
            }
        )
        return serializer.is_valid()

    def test_long_assistant_reply_is_accepted(self):
        self.assertTrue(self.is_valid("assistant", settings.CHAT_MAX_MESSAGE_CHARS + 1))

    def test_visitor_turn_keeps_the_message_limit(self):
        self.assertTrue(self.is_valid("user", settings.CHAT_MAX_MESSAGE_CHARS))
        self.assertFalse(self.is_valid("user", settings.CHAT_MAX_MESSAGE_CHARS + 1))

    def test_assistant_turn_still_has_a_limit(self):
        self.assertTrue(self.is_valid("assistant", settings.CHAT_MAX_REPLY_CHARS))
        self.assertFalse(self.is_valid("assistant", settings.CHAT_MAX_REPLY_CHARS + 1))
