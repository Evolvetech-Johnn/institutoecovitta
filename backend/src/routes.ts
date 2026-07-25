import { FastifyInstance } from 'fastify';
import { supabase } from './supabase';

export async function registrationRoutes(fastify: FastifyInstance) {
  fastify.post('/api/register', async (request, reply) => {
    try {
      const data = request.body as any;
      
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
            activity_area: data.activity_area
          }
        ]);
        
      if (error) {
        fastify.log.error(error);
        return reply.status(400).send({ error: 'Erro ao salvar no banco de dados', details: error });
      }
      
      return reply.status(201).send({ message: 'Cadastro realizado com sucesso!', result });
    } catch (err) {
      fastify.log.error(err);
      return reply.status(500).send({ error: 'Erro interno no servidor' });
    }
  });
}
