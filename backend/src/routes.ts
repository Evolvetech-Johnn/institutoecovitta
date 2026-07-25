import { FastifyInstance } from 'fastify';
import { supabase } from './supabase';
import { z } from 'zod';

const registerSchema = z.object({
  type: z.enum(['pf', 'pj', 'ong']),
  name: z.string().min(2),
  document: z.string().optional(),
  phone: z.string().min(8),
  email: z.string().email(),
  address: z.string().optional(),
  interest: z.string().optional(),
  contact_person: z.string().optional(),
  activity_area: z.string().optional(),
  consent: z.literal(true)
});

export async function registrationRoutes(fastify: FastifyInstance) {
  fastify.post('/api/register', async (request, reply) => {
    try {
      const data = registerSchema.parse(request.body);
      
      const { data: result, error } = await supabase
        .from('registrations')
        .insert([
          {
            type: data.type,
            name: data.name,
            document: data.document,
            phone: data.phone,
            email: data.email,
            address: data.address,
            interest: data.interest,
            contact_person: data.contact_person,
            activity_area: data.activity_area,
            consent_accepted_at: new Date().toISOString()
          }
        ]);
        
      if (error) {
        fastify.log.error(error);
        return reply.status(400).send({ error: 'Erro ao salvar no banco de dados', details: error });
      }
      
      return reply.status(201).send({ message: 'Cadastro realizado com sucesso!', result });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return reply.status(400).send({ error: 'Dados inválidos', details: (err as any).errors });
      }
      fastify.log.error(err);
      return reply.status(500).send({ error: 'Erro interno no servidor' });
    }
  });
}
