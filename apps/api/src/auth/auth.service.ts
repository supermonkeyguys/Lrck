import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from './user.schema';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private jwtService: JwtService,
  ) {}

  async register(email: string, password: string, name: string) {
    const existing = await this.userModel.findOne({ email });
    if (existing) {
      throw new UnauthorizedException('该邮箱已被注册');
    }
    
    // Hash the password with bcrypt (salt rounds = 10)
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const user = await this.userModel.create({ email, password: hashedPassword, name });
    const token = this.jwtService.sign({ sub: user._id, email: user.email });
    return { token, user: { id: user._id, email: user.email, name: user.name } };
  }

  async login(email: string, password: string) {
    const user = await this.userModel.findOne({ email });

    // Verify user exists and password matches hash
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException('邮箱或密码不正确');
    }
    
    const token = this.jwtService.sign({ sub: user._id, email: user.email });
    return { token, user: { id: user._id, email: user.email, name: user.name } };
  }

  async findById(id: string) {
    return this.userModel.findById(id).select('-password');
  }
}
