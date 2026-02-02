'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface TaskAction {
  action: 'create' | 'update' | 'delete' | 'complete' | 'search' | 'filter';
  title?: string;
  priority?: 'Low' | 'Medium' | 'High';
  dueDate?: string | null;
  description?: string;
  query?: string;
}

interface TaskFormData {
  title: string;
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string | null;
  description: string;
}

type ChatStep = 'initial' | 'askingOperation' | 'askingTitle' | 'askingPriority' | 'askingDueDate' | 'askingDescription' | 'confirming';

interface AIChatbotProps {
  onTaskAction: (action: TaskAction) => void;
}

export default function AIChatbot({ onTaskAction }: AIChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m your AI task assistant. I can help you create, update, delete, or search for tasks. What would you like to do?',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState<ChatStep>('initial');
  const [currentOperation, setCurrentOperation] = useState<'create' | 'update' | 'delete' | 'search' | null>(null);
  const [taskData, setTaskData] = useState<TaskFormData>({
    title: '',
    priority: 'Medium',
    dueDate: null,
    description: ''
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!inputValue.trim() || isLoading) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Process the user input based on the current step
      await processUserInputByStep(inputValue);
    } catch (error) {
      console.error('Error processing user input:', error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error processing your request. Please try again.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setInputValue('');
    }
  };

  const processUserInputByStep = async (input: string) => {
    const normalizedInput = input.trim().toLowerCase();

    switch (currentStep) {
      case 'initial':
        // Determine the operation based on user input
        if (normalizedInput.includes('create') || normalizedInput.includes('new') || normalizedInput.includes('add')) {
          setCurrentOperation('create');
          setCurrentStep('askingTitle');
          const assistantMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: 'Great! Let\'s create a new task. What would you like to name your task? Please provide a title for the task.',
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, assistantMessage]);
        } else if (normalizedInput.includes('update') || normalizedInput.includes('edit') || normalizedInput.includes('change')) {
          setCurrentOperation('update');
          setCurrentStep('askingTitle');
          const assistantMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: 'Sure! Which task would you like to update? Please provide the title of the task you want to edit.',
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, assistantMessage]);
        } else if (normalizedInput.includes('delete') || normalizedInput.includes('remove') || normalizedInput.includes('del')) {
          setCurrentOperation('delete');
          setCurrentStep('askingTitle');
          const assistantMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: 'Which task would you like to delete? Please provide the title of the task you want to remove.',
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, assistantMessage]);
        } else if (normalizedInput.includes('search') || normalizedInput.includes('find') || normalizedInput.includes('look')) {
          setCurrentOperation('search');
          setCurrentStep('askingTitle'); // Reusing for search query
          const assistantMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: 'What are you looking for? Please provide keywords to search for in your tasks.',
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, assistantMessage]);
        } else {
          // Stay in initial state but provide options
          const assistantMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: 'I can help you with the following operations:\n- Create a new task\n- Update an existing task\n- Delete a task\n- Search for tasks\n\nPlease let me know what you\'d like to do.',
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, assistantMessage]);
        }
        break;

      case 'askingTitle':
        // Save the title and proceed based on operation
        setTaskData(prev => ({ ...prev, title: input }));

        if (currentOperation === 'create') {
          // For create, ask for priority
          setCurrentStep('askingPriority');
          const priorityMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: `Got it! Your task title is "${input}". Now, what priority would you like to set for this task? Options are: Low, Medium, or High.`,
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, priorityMessage]);
        } else if (currentOperation === 'update') {
          // For update, ask what to update
          setCurrentStep('askingOperation');
          const updateMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: `Which aspect of the task "${input}" would you like to update?\n- Priority\n- Due date\n- Description\n- Title\n\nPlease specify what you'd like to change.`,
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, updateMessage]);
        } else if (currentOperation === 'delete' || currentOperation === 'search') {
          // For delete and search, confirm the action
          setCurrentStep('confirming');
          showConfirmationMessage();
        }
        break;

      case 'askingOperation':
        // For update operation, determine what to update
        if (currentOperation === 'update') {
          const updateField = input.toLowerCase();
          if (updateField.includes('priority')) {
            setCurrentStep('askingPriority');
            const priorityMessage: ChatMessage = {
              id: (Date.now() + 1).toString(),
              role: 'assistant',
              content: `What priority would you like to set for the task "${taskData.title}"? Options are: Low, Medium, or High.`,
              timestamp: new Date(),
            };
            setMessages(prev => [...prev, priorityMessage]);
          } else if (updateField.includes('due') || updateField.includes('date')) {
            setCurrentStep('askingDueDate');
            const dateMessage: ChatMessage = {
              id: (Date.now() + 1).toString(),
              role: 'assistant',
              content: `Please provide the new due date for the task "${taskData.title}" in YYYY-MM-DD format (e.g., 2026-02-15), or say "no" to remove the due date.`,
              timestamp: new Date(),
            };
            setMessages(prev => [...prev, dateMessage]);
          } else if (updateField.includes('description') || updateField.includes('desc')) {
            setCurrentStep('askingDescription');
            const descMessage: ChatMessage = {
              id: (Date.now() + 1).toString(),
              role: 'assistant',
              content: `Please provide the new description for the task "${taskData.title}", or say "no" to remove the description.`,
              timestamp: new Date(),
            };
            setMessages(prev => [...prev, descMessage]);
          } else if (updateField.includes('title')) {
            setCurrentStep('askingTitle'); // Reuse for new title
            const titleMessage: ChatMessage = {
              id: (Date.now() + 1).toString(),
              role: 'assistant',
              content: `Please provide the new title for the task.`,
              timestamp: new Date(),
            };
            setMessages(prev => [...prev, titleMessage]);
          } else {
            // Invalid update field
            const errorMessage: ChatMessage = {
              id: (Date.now() + 1).toString(),
              role: 'assistant',
              content: 'Please specify what you\'d like to update: priority, due date, description, or title.',
              timestamp: new Date(),
            };
            setMessages(prev => [...prev, errorMessage]);
          }
        }
        break;

      case 'askingPriority':
        // Validate and save the priority
        const priority = normalizePriority(input);
        if (priority) {
          setTaskData(prev => ({ ...prev, priority }));

          if (currentOperation === 'create') {
            setCurrentStep('askingDueDate');
            const dateMessage: ChatMessage = {
              id: (Date.now() + 1).toString(),
              role: 'assistant',
              content: `Priority set to ${priority}. Now, would you like to set a due date for this task? If yes, please provide the date in YYYY-MM-DD format (e.g., 2026-02-15), or say "no" to skip.`,
              timestamp: new Date(),
            };
            setMessages(prev => [...prev, dateMessage]);
          } else {
            // For update, confirm the change
            setCurrentStep('confirming');
            showConfirmationMessage();
          }
        } else {
          // Invalid priority, ask again
          const errorMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: 'Please provide a valid priority: Low, Medium, or High.',
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, errorMessage]);
        }
        break;

      case 'askingDueDate':
        if (normalizedInput.includes('no') || normalizedInput.includes('skip')) {
          // Skip due date
          setTaskData(prev => ({ ...prev, dueDate: null }));

          if (currentOperation === 'create') {
            setCurrentStep('askingDescription');
            const descriptionMessage: ChatMessage = {
              id: (Date.now() + 1).toString(),
              role: 'assistant',
              content: 'No problem! Now, would you like to add a description for this task? If yes, please provide it, or say "no" to skip.',
              timestamp: new Date(),
            };
            setMessages(prev => [...prev, descriptionMessage]);
          } else {
            // For update, confirm the change
            setCurrentStep('confirming');
            showConfirmationMessage();
          }
        } else {
          // Try to parse the date
          const dateRegex = /\b(\d{4}-\d{2}-\d{2})\b/;
          const dateMatch = input.match(dateRegex);

          if (dateMatch) {
            const dateStr = dateMatch[1];
            // Validate the date
            const date = new Date(dateStr);
            if (!isNaN(date.getTime())) {
              // Valid date
              setTaskData(prev => ({ ...prev, dueDate: date.toISOString() }));

              if (currentOperation === 'create') {
                setCurrentStep('askingDescription');
                const descriptionMessage: ChatMessage = {
                  id: (Date.now() + 1).toString(),
                  role: 'assistant',
                  content: `Due date set to ${dateStr}. Now, would you like to add a description for this task? If yes, please provide it, or say "no" to skip.`,
                  timestamp: new Date(),
                };
                setMessages(prev => [...prev, descriptionMessage]);
              } else {
                // For update, confirm the change
                setCurrentStep('confirming');
                showConfirmationMessage();
              }
            } else {
              // Invalid date
              const errorMessage: ChatMessage = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: 'Invalid date format. Please provide the date in YYYY-MM-DD format (e.g., 2026-02-15), or say "no" to skip.',
                timestamp: new Date(),
              };
              setMessages(prev => [...prev, errorMessage]);
            }
          } else {
            // Invalid date format
            const errorMessage: ChatMessage = {
              id: (Date.now() + 1).toString(),
              role: 'assistant',
              content: 'Invalid date format. Please provide the date in YYYY-MM-DD format (e.g., 2026-02-15), or say "no" to skip.',
              timestamp: new Date(),
            };
            setMessages(prev => [...prev, errorMessage]);
          }
        }
        break;

      case 'askingDescription':
        if (normalizedInput.includes('no') || normalizedInput.includes('skip')) {
          // Skip description
          setTaskData(prev => ({ ...prev, description: '' }));
          setCurrentStep('confirming');
          // Show confirmation message
          showConfirmationMessage();
        } else {
          // Save description and confirm
          setTaskData(prev => ({ ...prev, description: input }));
          setCurrentStep('confirming');
          // Show confirmation message
          showConfirmationMessage();
        }
        break;

      case 'confirming':
        if (normalizedInput.includes('yes') || normalizedInput.includes('confirm') || normalizedInput.includes('ok')) {
          // Perform the action based on current operation
          let taskAction: TaskAction;

          switch (currentOperation) {
            case 'create':
              taskAction = {
                action: 'create',
                title: taskData.title,
                priority: taskData.priority,
                dueDate: taskData.dueDate,
                description: taskData.description
              };
              break;
            case 'update':
              taskAction = {
                action: 'update',
                title: taskData.title,
                priority: taskData.priority,
                dueDate: taskData.dueDate,
                description: taskData.description
              };
              break;
            case 'delete':
              taskAction = {
                action: 'delete',
                title: taskData.title
              };
              break;
            case 'search':
              taskAction = {
                action: 'search',
                query: taskData.title
              };
              break;
            default:
              // Default to create if operation is unknown
              taskAction = {
                action: 'create',
                title: taskData.title,
                priority: taskData.priority,
                dueDate: taskData.dueDate,
                description: taskData.description
              };
          }

          // Execute the action
          onTaskAction(taskAction);

          // Show success message and reset
          let successMessage: ChatMessage;
          switch (currentOperation) {
            case 'create':
              successMessage = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: `Task "${taskData.title}" has been created successfully!`,
                timestamp: new Date(),
              };
              break;
            case 'update':
              successMessage = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: `Task "${taskData.title}" has been updated successfully!`,
                timestamp: new Date(),
              };
              break;
            case 'delete':
              successMessage = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: `Task "${taskData.title}" has been deleted successfully!`,
                timestamp: new Date(),
              };
              break;
            case 'search':
              successMessage = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: `Searching for tasks with "${taskData.title}"...`,
                timestamp: new Date(),
              };
              break;
            default:
              successMessage = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: `Operation completed successfully!`,
                timestamp: new Date(),
              };
          }

          setMessages(prev => [...prev, successMessage]);

          // Reset to initial state
          setCurrentStep('initial');
          setCurrentOperation(null);
          setTaskData({
            title: '',
            priority: 'Medium',
            dueDate: null,
            description: ''
          });
        } else if (normalizedInput.includes('no') || normalizedInput.includes('cancel')) {
          // Cancel and reset
          const cancelMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: 'Operation cancelled. How else can I help you?',
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, cancelMessage]);

          // Reset to initial state
          setCurrentStep('initial');
          setCurrentOperation(null);
          setTaskData({
            title: '',
            priority: 'Medium',
            dueDate: null,
            description: ''
          });
        } else {
          // Ask for confirmation again
          const confirmMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: 'Would you like to proceed with this action? Please say "yes" to confirm or "no" to cancel.',
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, confirmMessage]);
        }
        break;
    }
  };

  const normalizePriority = (input: string): 'Low' | 'Medium' | 'High' | null => {
    const normalized = input.trim().toLowerCase();

    if (normalized.includes('low')) {
      return 'Low';
    } else if (normalized.includes('medium') || normalized.includes('mid')) {
      return 'Medium';
    } else if (normalized.includes('high') || normalized.includes('urgent')) {
      return 'High';
    }

    return null;
  };

  const showConfirmationMessage = () => {
    let actionText = '';
    switch (currentOperation) {
      case 'create':
        actionText = 'create';
        break;
      case 'update':
        actionText = 'update';
        break;
      case 'delete':
        actionText = 'delete';
        break;
      case 'search':
        actionText = 'search for';
        break;
      default:
        actionText = 'perform';
    }

    const confirmMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: `Here's a summary of the action:\n` +
               `- Operation: ${actionText.charAt(0).toUpperCase() + actionText.slice(1)} task\n` +
               `- Title: ${taskData.title}\n` +
               (currentOperation === 'create' || currentOperation === 'update' ? `- Priority: ${taskData.priority}\n` : '') +
               (currentOperation === 'create' || currentOperation === 'update' ? (taskData.dueDate ? `- Due Date: ${taskData.dueDate.split('T')[0]}\n` : '- Due Date: Not set\n') : '') +
               (currentOperation === 'create' || currentOperation === 'update' ? (taskData.description ? `- Description: ${taskData.description}\n` : '- Description: Not provided\n') : '') +
               `\nWould you like to proceed? Please say "yes" to confirm or "no" to cancel.`,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, confirmMessage]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-xl border border-slate-200 dark:border-zinc-700 w-96 h-[500px] flex flex-col">
          <div className="bg-gradient-to-r from-purple-400 to-purple-500 p-4 rounded-t-2xl">
            <div className="flex justify-between items-center">
              <h3 className="text-white font-semibold flex items-center">
                <Bot className="w-5 h-5 mr-2" />
                AI Task Assistant
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-gray-200"
              >
                ×
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[340px]">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                    message.role === 'user'
                      ? 'bg-purple-100 dark:bg-purple-900/50 text-slate-900 dark:text-white rounded-br-none'
                      : 'bg-slate-100 dark:bg-zinc-700 text-slate-900 dark:text-white rounded-bl-none'
                  }`}
                >
                  <div className="flex items-start space-x-2">
                    {message.role === 'assistant' && (
                      <Bot className="w-4 h-4 mt-0.5 text-purple-500 dark:text-purple-400 flex-shrink-0" />
                    )}
                    <p>{message.content}</p>
                    {message.role === 'user' && (
                      <User className="w-4 h-4 mt-0.5 text-purple-500 dark:text-purple-400 flex-shrink-0" />
                    )}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-100 dark:bg-zinc-700 text-slate-900 dark:text-white rounded-2xl rounded-bl-none px-4 py-2 max-w-[80%]">
                  <div className="flex items-center space-x-2">
                    <Bot className="w-4 h-4 text-purple-500 dark:text-purple-400" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-slate-500 dark:bg-slate-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-slate-500 dark:bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-slate-500 dark:bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200 dark:border-zinc-700">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={
                  currentStep === 'initial' ? 'What would you like to do?...' :
                  currentStep === 'askingTitle' ? (currentOperation === 'create' ? 'Enter task title...' :
                                                   currentOperation === 'update' ? 'Enter task title to update...' :
                                                   currentOperation === 'delete' ? 'Enter task title to delete...' :
                                                   'Enter search terms...') :
                  currentStep === 'askingPriority' ? 'Enter priority (Low/Medium/High)...' :
                  currentStep === 'askingDueDate' ? 'Enter due date (YYYY-MM-DD) or "no"...' :
                  currentStep === 'askingDescription' ? 'Enter description or "no"...' :
                  currentStep === 'askingOperation' ? 'What would you like to update?...' :
                  'Confirm or cancel...'
                }
                className="flex-1 px-4 py-2 bg-slate-50 dark:bg-zinc-700 border border-slate-300 dark:border-zinc-600 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-slate-900 dark:text-white text-sm"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="bg-purple-500 hover:bg-purple-600 text-white rounded-lg p-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-purple-400 to-purple-500 text-white rounded-full p-4 shadow-lg hover:from-purple-500 hover:to-purple-600 flex items-center justify-center"
          aria-label="Open AI Chatbot"
        >
          <Bot className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}