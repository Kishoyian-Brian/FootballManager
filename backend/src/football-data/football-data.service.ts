import { HttpService } from '@nestjs/axios';
import {
  BadGatewayException,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { AxiosError } from 'axios';
import { request } from 'http';

interface ApiFootballResponse<T> {
  get: string;
  errors: unknown;
  results: number;
  paging?: {
    current: number;
    total: number;
  };
  response: T;
}

interface ProviderStatus {
  subscription: {
    plan: string;
    end: string;
    active: boolean;
  };
  requests: {
    current: number;
    limit_day: number;
  };
}

@Injectable()
export class FootballDataService {
  constructor(private readonly http: HttpService) {}

  private hasProviderErrors(errors: unknown): boolean {
    if (Array.isArray(errors)) {
      return errors.length > 0;
    }

    if (errors && typeof errors === 'object') {
      return Object.keys(errors).length > 0;
    }
    return Boolean(errors);
  }

  private async get<T>(
    endpoint: string,
    params?: Record<string, string | number>,
  ): Promise<ApiFootballResponse<T>> {
    try {
      const { data } = await this.http.axiosRef.get<ApiFootballResponse<T>>(
        endpoint,
        { params },
      );
      if (this.hasProviderErrors(data.errors)) {
        throw new BadGatewayException({
          message: 'Football data provider returned an error',
          errors: data.errors,
        });
      }
      return data;
    } catch (error) {
      if (error instanceof BadGatewayException) {
        throw error;
      }
      if (error instanceof AxiosError) {
        if (error.code === 'ECONNABORTED') {
          throw new ServiceUnavailableException(
            'Football Data Provider Timeout',
          );
        }
        throw new BadGatewayException(
          'Unable To Communicate With Footbal Data Provider',
        );
      }
      throw error;
    }
  }

  async getAccountStatus() {
    const result = await this.get<ProviderStatus>('status');
    return {
      subscription: result.response.subscription,
      request: result.response.requests,
    };
  }

  async getLeagues(search?: string) {
    const params: Record<string, string> = {};

    if (search) {
      params.search = search;
    }
    const result = await this.get<any[]>('leagus', params);
    return {
      results: result.results,
      data: result.response,
    };
  }
}
