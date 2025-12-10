import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAssetDto } from './dto/create-asset.dto';

@Injectable()
export class AssetsService {
  constructor(private prisma: PrismaService) { }

  create(createAssetDto: CreateAssetDto) {
    return this.prisma.asset.create({ data: createAssetDto });
  }

  findAll() {
    return this.prisma.asset.findMany({
      orderBy: { createdAt: 'desc' }
    });
  }

  findOne(id: string) { return this.prisma.asset.findUnique({ where: { id } }); }
  update(id: string, updateAssetDto: any) { return this.prisma.asset.update({ where: { id }, data: updateAssetDto }); }
  remove(id: string) { return this.prisma.asset.delete({ where: { id } }); }
}