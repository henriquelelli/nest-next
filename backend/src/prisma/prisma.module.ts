import { Module, Global } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // Deixa global pra não precisar importar em todo lugar
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule { }