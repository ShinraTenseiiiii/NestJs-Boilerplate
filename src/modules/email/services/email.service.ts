import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { EmailLog } from '../entities/email-log.entity';
import { EmailStatus } from '../../../shared/enums';

export interface SendEmailDto {
  to: string;
  subject: string;
  html: string;
  template?: string;
  tenantId?: string;
}

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor(
    @InjectRepository(EmailLog)
    private emailLogRepository: Repository<EmailLog>,
    private configService: ConfigService,
  ) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('mail.host'),
      port: this.configService.get<number>('mail.port'),
      secure: this.configService.get<boolean>('mail.secure'),
      auth: {
        user: this.configService.get<string>('mail.user'),
        pass: this.configService.get<string>('mail.password'),
      },
    });
  }

  async sendEmail(emailDto: SendEmailDto): Promise<void> {
    const from = this.configService.get<string>('mail.from');

    // Create log entry
    const emailLog = this.emailLogRepository.create({
      toEmail: emailDto.to,
      fromEmail: from,
      subject: emailDto.subject,
      template: emailDto.template,
      tenantId: emailDto.tenantId,
      status: EmailStatus.PENDING,
    });

    try {
      await this.transporter.sendMail({
        from,
        to: emailDto.to,
        subject: emailDto.subject,
        html: emailDto.html,
      });

      emailLog.status = EmailStatus.SENT;
      emailLog.sentAt = new Date();
    } catch (error) {
      emailLog.status = EmailStatus.FAILED;
      emailLog.errorMessage = error.message;
    }

    await this.emailLogRepository.save(emailLog);
  }
}
