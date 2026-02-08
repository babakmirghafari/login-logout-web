import { Component, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  reasoning?: string;
  response?: string;
  sql?: string;
  timestamp: Date;
}

@Component({
  selector: 'app-chat-ai',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './chat-ai.component.html',
  styleUrl: './chat-ai.component.scss'
})
export class ChatAiComponent implements AfterViewChecked {
  @ViewChild('messagesEnd') messagesEnd!: ElementRef;
  @ViewChild('inputRef') inputRef!: ElementRef;

  messages: Message[] = [
    {
      id: 1,
      role: 'assistant',
      content: 'Hello! I\'m your AI assistant. I can help you with questions about your maintenance system, data analysis, and SQL queries.',
      timestamp: new Date(),
    }
  ];

  input = '';
  isLoading = false;
  private shouldScroll = false;

  ngAfterViewChecked(): void {
    if (this.shouldScroll) {
      this.scrollToBottom();
      this.shouldScroll = false;
    }
  }

  scrollToBottom(): void {
    try {
      this.messagesEnd?.nativeElement?.scrollIntoView({ behavior: 'smooth' });
    } catch (err) {}
  }

  getTextDirection(text: string): 'rtl' | 'ltr' {
    if (!text) return 'ltr';
    const rtlRegex = /[\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC]/;
    return rtlRegex.test(text.charAt(0)) ? 'rtl' : 'ltr';
  }

  onSubmit(event?: Event): void {
    event?.preventDefault();
    if (!this.input.trim() || this.isLoading) return;

    const userMessage: Message = {
      id: this.messages.length + 1,
      role: 'user',
      content: this.input,
      timestamp: new Date(),
    };

    this.messages = [...this.messages, userMessage];
    const userInput = this.input;
    this.input = '';
    this.isLoading = true;
    this.shouldScroll = true;

    setTimeout(() => {
      const hasSQL = userInput.toLowerCase().includes('sql') ||
        userInput.toLowerCase().includes('query') ||
        userInput.toLowerCase().includes('database') ||
        userInput.toLowerCase().includes('select') ||
        userInput.toLowerCase().includes('work order') ||
        userInput.toLowerCase().includes('asset');

      const aiMessage: Message = {
        id: this.messages.length + 1,
        role: 'assistant',
        content: '',
        reasoning: hasSQL
          ? 'To answer your question, I need to analyze the database structure and determine the appropriate tables and relationships. I\'ll construct a SQL query that retrieves the requested information efficiently.'
          : 'I understand your question. Let me provide you with a comprehensive answer based on the maintenance system data and best practices.',
        response: hasSQL
          ? 'Based on your query about work orders, I\'ve prepared a SQL query that will retrieve the information you need. This query joins the work orders table with assets and shows relevant details including status, priority, and assigned technicians.'
          : 'Here\'s what you need to know: The maintenance system allows you to track assets, schedule preventive maintenance, manage work orders, and monitor inventory parts. You can access different modules from the left sidebar menu. Each section has detailed forms and lists to help you manage your operations effectively.',
        sql: hasSQL
          ? `SELECT \n    wo.work_order_id,\n    wo.title,\n    wo.description,\n    wo.status,\n    wo.priority,\n    wo.created_date,\n    wo.due_date,\n    a.asset_name,\n    a.asset_code,\n    u.username AS assigned_to\nFROM work_orders wo\nLEFT JOIN assets a ON wo.asset_id = a.asset_id\nLEFT JOIN users u ON wo.assigned_user_id = u.user_id\nWHERE wo.status IN ('Open', 'In Progress')\nORDER BY wo.priority DESC, wo.due_date ASC\nLIMIT 50;`
          : undefined,
        timestamp: new Date(),
      };

      this.messages = [...this.messages, aiMessage];
      this.isLoading = false;
      this.shouldScroll = true;
    }, 1500);
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.onSubmit();
    }
  }

  copySQL(sql: string | undefined): void {
    if (sql) {
      navigator.clipboard.writeText(sql);
    }
  }

  formatTime(date: Date): string {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  }
}
