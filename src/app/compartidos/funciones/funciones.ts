import { Component } from '@angular/core';
import { Icon, IconName } from '../icon';
import { Reveal } from '../reveal';
import { HlmAccordionImports } from '@spartan-ng/helm/accordion';


@Component({
  selector: 'app-funciones',
  imports: [Icon, Reveal, HlmAccordionImports ],
  templateUrl: './funciones.html',
  styleUrl: './funciones.css',
 
})
export class Funciones {
  protected readonly items: { icon: IconName; tone: string; title: string; text: string }[] = [
    { icon: 'check', tone: 'bg-sage-100 text-sage-700', title: 'Tareas claras', text: 'Estados, prioridades y responsables en un tablero que todos entienden.' },
    { icon: 'file', tone: 'bg-ct-100 text-ct-600', title: 'Documentos con versiones', text: 'Adjunta requisitos, actas y entregables a la tarea que los necesita y conserva cada versión.' },
    { icon: 'clock', tone: 'bg-sage-100 text-sage-700', title: 'Cronómetro integrado', text: 'Registra el tiempo dedicado a cada tarea con un clic y compáralo con lo estimado.' },
    { icon: 'shield', tone: 'bg-ct-100 text-ct-600', title: 'Historial de cambios', text: 'Consulta quién cambió un estado, una fecha o un documento, y cuándo lo hizo.' },
  ];

  public items2 = [
		{
			value: 'billing',
			trigger: 'How does billing work?',
			content:
				'We offer monthly and annual subscription plans. Billing is charged at the beginning of each cycle, and you can cancel anytime. All plans include automatic backups, 24/7 support, and unlimited team members.',
		},
		{
			value: 'security',
			trigger: 'Is my data secure?',
			content:
				'Yes. We use end-to-end encryption, SOC 2 Type II compliance, and regular third-party security audits. All data is encrypted at rest and in transit using industry-standard protocols.',
		},
		{
			value: 'integration',
			trigger: 'What integrations do you support?',
			content:
				'We integrate with 500+ popular tools including Slack, Zapier, Salesforce, HubSpot, and more. You can also build custom integrations using our REST API and webhooks.',
		},
	];
}
