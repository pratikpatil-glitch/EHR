import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type providerModel = runtime.Types.Result.DefaultSelection<Prisma.$providerPayload>;
export type AggregateProvider = {
    _count: ProviderCountAggregateOutputType | null;
    _min: ProviderMinAggregateOutputType | null;
    _max: ProviderMaxAggregateOutputType | null;
};
export type ProviderMinAggregateOutputType = {
    id: string | null;
    firstName: string | null;
    lastName: string | null;
    email: string | null;
    phone: string | null;
    specialization: string | null;
    created: Date | null;
    updatedAt: Date | null;
};
export type ProviderMaxAggregateOutputType = {
    id: string | null;
    firstName: string | null;
    lastName: string | null;
    email: string | null;
    phone: string | null;
    specialization: string | null;
    created: Date | null;
    updatedAt: Date | null;
};
export type ProviderCountAggregateOutputType = {
    id: number;
    firstName: number;
    lastName: number;
    email: number;
    phone: number;
    specialization: number;
    created: number;
    updatedAt: number;
    _all: number;
};
export type ProviderMinAggregateInputType = {
    id?: true;
    firstName?: true;
    lastName?: true;
    email?: true;
    phone?: true;
    specialization?: true;
    created?: true;
    updatedAt?: true;
};
export type ProviderMaxAggregateInputType = {
    id?: true;
    firstName?: true;
    lastName?: true;
    email?: true;
    phone?: true;
    specialization?: true;
    created?: true;
    updatedAt?: true;
};
export type ProviderCountAggregateInputType = {
    id?: true;
    firstName?: true;
    lastName?: true;
    email?: true;
    phone?: true;
    specialization?: true;
    created?: true;
    updatedAt?: true;
    _all?: true;
};
export type ProviderAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.providerWhereInput;
    orderBy?: Prisma.providerOrderByWithRelationInput | Prisma.providerOrderByWithRelationInput[];
    cursor?: Prisma.providerWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ProviderCountAggregateInputType;
    _min?: ProviderMinAggregateInputType;
    _max?: ProviderMaxAggregateInputType;
};
export type GetProviderAggregateType<T extends ProviderAggregateArgs> = {
    [P in keyof T & keyof AggregateProvider]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateProvider[P]> : Prisma.GetScalarType<T[P], AggregateProvider[P]>;
};
export type providerGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.providerWhereInput;
    orderBy?: Prisma.providerOrderByWithAggregationInput | Prisma.providerOrderByWithAggregationInput[];
    by: Prisma.ProviderScalarFieldEnum[] | Prisma.ProviderScalarFieldEnum;
    having?: Prisma.providerScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ProviderCountAggregateInputType | true;
    _min?: ProviderMinAggregateInputType;
    _max?: ProviderMaxAggregateInputType;
};
export type ProviderGroupByOutputType = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    specialization: string;
    created: Date;
    updatedAt: Date;
    _count: ProviderCountAggregateOutputType | null;
    _min: ProviderMinAggregateOutputType | null;
    _max: ProviderMaxAggregateOutputType | null;
};
export type GetProviderGroupByPayload<T extends providerGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ProviderGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ProviderGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ProviderGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ProviderGroupByOutputType[P]>;
}>>;
export type providerWhereInput = {
    AND?: Prisma.providerWhereInput | Prisma.providerWhereInput[];
    OR?: Prisma.providerWhereInput[];
    NOT?: Prisma.providerWhereInput | Prisma.providerWhereInput[];
    id?: Prisma.StringFilter<"provider"> | string;
    firstName?: Prisma.StringFilter<"provider"> | string;
    lastName?: Prisma.StringFilter<"provider"> | string;
    email?: Prisma.StringFilter<"provider"> | string;
    phone?: Prisma.StringFilter<"provider"> | string;
    specialization?: Prisma.StringFilter<"provider"> | string;
    created?: Prisma.DateTimeFilter<"provider"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"provider"> | Date | string;
    appointments?: Prisma.AppointmentListRelationFilter;
};
export type providerOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    specialization?: Prisma.SortOrder;
    created?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    appointments?: Prisma.AppointmentOrderByRelationAggregateInput;
};
export type providerWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    email?: string;
    AND?: Prisma.providerWhereInput | Prisma.providerWhereInput[];
    OR?: Prisma.providerWhereInput[];
    NOT?: Prisma.providerWhereInput | Prisma.providerWhereInput[];
    firstName?: Prisma.StringFilter<"provider"> | string;
    lastName?: Prisma.StringFilter<"provider"> | string;
    phone?: Prisma.StringFilter<"provider"> | string;
    specialization?: Prisma.StringFilter<"provider"> | string;
    created?: Prisma.DateTimeFilter<"provider"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"provider"> | Date | string;
    appointments?: Prisma.AppointmentListRelationFilter;
}, "id" | "email">;
export type providerOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    specialization?: Prisma.SortOrder;
    created?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.providerCountOrderByAggregateInput;
    _max?: Prisma.providerMaxOrderByAggregateInput;
    _min?: Prisma.providerMinOrderByAggregateInput;
};
export type providerScalarWhereWithAggregatesInput = {
    AND?: Prisma.providerScalarWhereWithAggregatesInput | Prisma.providerScalarWhereWithAggregatesInput[];
    OR?: Prisma.providerScalarWhereWithAggregatesInput[];
    NOT?: Prisma.providerScalarWhereWithAggregatesInput | Prisma.providerScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"provider"> | string;
    firstName?: Prisma.StringWithAggregatesFilter<"provider"> | string;
    lastName?: Prisma.StringWithAggregatesFilter<"provider"> | string;
    email?: Prisma.StringWithAggregatesFilter<"provider"> | string;
    phone?: Prisma.StringWithAggregatesFilter<"provider"> | string;
    specialization?: Prisma.StringWithAggregatesFilter<"provider"> | string;
    created?: Prisma.DateTimeWithAggregatesFilter<"provider"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"provider"> | Date | string;
};
export type providerCreateInput = {
    id?: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    specialization: string;
    created?: Date | string;
    updatedAt?: Date | string;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutProviderInput;
};
export type providerUncheckedCreateInput = {
    id?: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    specialization: string;
    created?: Date | string;
    updatedAt?: Date | string;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutProviderInput;
};
export type providerUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    specialization?: Prisma.StringFieldUpdateOperationsInput | string;
    created?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    appointments?: Prisma.AppointmentUpdateManyWithoutProviderNestedInput;
};
export type providerUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    specialization?: Prisma.StringFieldUpdateOperationsInput | string;
    created?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutProviderNestedInput;
};
export type providerCreateManyInput = {
    id?: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    specialization: string;
    created?: Date | string;
    updatedAt?: Date | string;
};
export type providerUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    specialization?: Prisma.StringFieldUpdateOperationsInput | string;
    created?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type providerUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    specialization?: Prisma.StringFieldUpdateOperationsInput | string;
    created?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type providerCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    specialization?: Prisma.SortOrder;
    created?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type providerMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    specialization?: Prisma.SortOrder;
    created?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type providerMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    firstName?: Prisma.SortOrder;
    lastName?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    specialization?: Prisma.SortOrder;
    created?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ProviderScalarRelationFilter = {
    is?: Prisma.providerWhereInput;
    isNot?: Prisma.providerWhereInput;
};
export type providerCreateNestedOneWithoutAppointmentsInput = {
    create?: Prisma.XOR<Prisma.providerCreateWithoutAppointmentsInput, Prisma.providerUncheckedCreateWithoutAppointmentsInput>;
    connectOrCreate?: Prisma.providerCreateOrConnectWithoutAppointmentsInput;
    connect?: Prisma.providerWhereUniqueInput;
};
export type providerUpdateOneRequiredWithoutAppointmentsNestedInput = {
    create?: Prisma.XOR<Prisma.providerCreateWithoutAppointmentsInput, Prisma.providerUncheckedCreateWithoutAppointmentsInput>;
    connectOrCreate?: Prisma.providerCreateOrConnectWithoutAppointmentsInput;
    upsert?: Prisma.providerUpsertWithoutAppointmentsInput;
    connect?: Prisma.providerWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.providerUpdateToOneWithWhereWithoutAppointmentsInput, Prisma.providerUpdateWithoutAppointmentsInput>, Prisma.providerUncheckedUpdateWithoutAppointmentsInput>;
};
export type providerCreateWithoutAppointmentsInput = {
    id?: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    specialization: string;
    created?: Date | string;
    updatedAt?: Date | string;
};
export type providerUncheckedCreateWithoutAppointmentsInput = {
    id?: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    specialization: string;
    created?: Date | string;
    updatedAt?: Date | string;
};
export type providerCreateOrConnectWithoutAppointmentsInput = {
    where: Prisma.providerWhereUniqueInput;
    create: Prisma.XOR<Prisma.providerCreateWithoutAppointmentsInput, Prisma.providerUncheckedCreateWithoutAppointmentsInput>;
};
export type providerUpsertWithoutAppointmentsInput = {
    update: Prisma.XOR<Prisma.providerUpdateWithoutAppointmentsInput, Prisma.providerUncheckedUpdateWithoutAppointmentsInput>;
    create: Prisma.XOR<Prisma.providerCreateWithoutAppointmentsInput, Prisma.providerUncheckedCreateWithoutAppointmentsInput>;
    where?: Prisma.providerWhereInput;
};
export type providerUpdateToOneWithWhereWithoutAppointmentsInput = {
    where?: Prisma.providerWhereInput;
    data: Prisma.XOR<Prisma.providerUpdateWithoutAppointmentsInput, Prisma.providerUncheckedUpdateWithoutAppointmentsInput>;
};
export type providerUpdateWithoutAppointmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    specialization?: Prisma.StringFieldUpdateOperationsInput | string;
    created?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type providerUncheckedUpdateWithoutAppointmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    firstName?: Prisma.StringFieldUpdateOperationsInput | string;
    lastName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    specialization?: Prisma.StringFieldUpdateOperationsInput | string;
    created?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProviderCountOutputType = {
    appointments: number;
};
export type ProviderCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    appointments?: boolean | ProviderCountOutputTypeCountAppointmentsArgs;
};
export type ProviderCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProviderCountOutputTypeSelect<ExtArgs> | null;
};
export type ProviderCountOutputTypeCountAppointmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AppointmentWhereInput;
};
export type providerSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    firstName?: boolean;
    lastName?: boolean;
    email?: boolean;
    phone?: boolean;
    specialization?: boolean;
    created?: boolean;
    updatedAt?: boolean;
    appointments?: boolean | Prisma.provider$appointmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.ProviderCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["provider"]>;
export type providerSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    firstName?: boolean;
    lastName?: boolean;
    email?: boolean;
    phone?: boolean;
    specialization?: boolean;
    created?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["provider"]>;
export type providerSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    firstName?: boolean;
    lastName?: boolean;
    email?: boolean;
    phone?: boolean;
    specialization?: boolean;
    created?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["provider"]>;
export type providerSelectScalar = {
    id?: boolean;
    firstName?: boolean;
    lastName?: boolean;
    email?: boolean;
    phone?: boolean;
    specialization?: boolean;
    created?: boolean;
    updatedAt?: boolean;
};
export type providerOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "firstName" | "lastName" | "email" | "phone" | "specialization" | "created" | "updatedAt", ExtArgs["result"]["provider"]>;
export type providerInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    appointments?: boolean | Prisma.provider$appointmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.ProviderCountOutputTypeDefaultArgs<ExtArgs>;
};
export type providerIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type providerIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $providerPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "provider";
    objects: {
        appointments: Prisma.$AppointmentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        specialization: string;
        created: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["provider"]>;
    composites: {};
};
export type providerGetPayload<S extends boolean | null | undefined | providerDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$providerPayload, S>;
export type providerCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<providerFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ProviderCountAggregateInputType | true;
};
export interface providerDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['provider'];
        meta: {
            name: 'provider';
        };
    };
    findUnique<T extends providerFindUniqueArgs>(args: Prisma.SelectSubset<T, providerFindUniqueArgs<ExtArgs>>): Prisma.Prisma__providerClient<runtime.Types.Result.GetResult<Prisma.$providerPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends providerFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, providerFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__providerClient<runtime.Types.Result.GetResult<Prisma.$providerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends providerFindFirstArgs>(args?: Prisma.SelectSubset<T, providerFindFirstArgs<ExtArgs>>): Prisma.Prisma__providerClient<runtime.Types.Result.GetResult<Prisma.$providerPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends providerFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, providerFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__providerClient<runtime.Types.Result.GetResult<Prisma.$providerPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends providerFindManyArgs>(args?: Prisma.SelectSubset<T, providerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$providerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends providerCreateArgs>(args: Prisma.SelectSubset<T, providerCreateArgs<ExtArgs>>): Prisma.Prisma__providerClient<runtime.Types.Result.GetResult<Prisma.$providerPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends providerCreateManyArgs>(args?: Prisma.SelectSubset<T, providerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends providerCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, providerCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$providerPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends providerDeleteArgs>(args: Prisma.SelectSubset<T, providerDeleteArgs<ExtArgs>>): Prisma.Prisma__providerClient<runtime.Types.Result.GetResult<Prisma.$providerPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends providerUpdateArgs>(args: Prisma.SelectSubset<T, providerUpdateArgs<ExtArgs>>): Prisma.Prisma__providerClient<runtime.Types.Result.GetResult<Prisma.$providerPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends providerDeleteManyArgs>(args?: Prisma.SelectSubset<T, providerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends providerUpdateManyArgs>(args: Prisma.SelectSubset<T, providerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends providerUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, providerUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$providerPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends providerUpsertArgs>(args: Prisma.SelectSubset<T, providerUpsertArgs<ExtArgs>>): Prisma.Prisma__providerClient<runtime.Types.Result.GetResult<Prisma.$providerPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends providerCountArgs>(args?: Prisma.Subset<T, providerCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ProviderCountAggregateOutputType> : number>;
    aggregate<T extends ProviderAggregateArgs>(args: Prisma.Subset<T, ProviderAggregateArgs>): Prisma.PrismaPromise<GetProviderAggregateType<T>>;
    groupBy<T extends providerGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: providerGroupByArgs['orderBy'];
    } : {
        orderBy?: providerGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, providerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProviderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: providerFieldRefs;
}
export interface Prisma__providerClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    appointments<T extends Prisma.provider$appointmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.provider$appointmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface providerFieldRefs {
    readonly id: Prisma.FieldRef<"provider", 'String'>;
    readonly firstName: Prisma.FieldRef<"provider", 'String'>;
    readonly lastName: Prisma.FieldRef<"provider", 'String'>;
    readonly email: Prisma.FieldRef<"provider", 'String'>;
    readonly phone: Prisma.FieldRef<"provider", 'String'>;
    readonly specialization: Prisma.FieldRef<"provider", 'String'>;
    readonly created: Prisma.FieldRef<"provider", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"provider", 'DateTime'>;
}
export type providerFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.providerSelect<ExtArgs> | null;
    omit?: Prisma.providerOmit<ExtArgs> | null;
    include?: Prisma.providerInclude<ExtArgs> | null;
    where: Prisma.providerWhereUniqueInput;
};
export type providerFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.providerSelect<ExtArgs> | null;
    omit?: Prisma.providerOmit<ExtArgs> | null;
    include?: Prisma.providerInclude<ExtArgs> | null;
    where: Prisma.providerWhereUniqueInput;
};
export type providerFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.providerSelect<ExtArgs> | null;
    omit?: Prisma.providerOmit<ExtArgs> | null;
    include?: Prisma.providerInclude<ExtArgs> | null;
    where?: Prisma.providerWhereInput;
    orderBy?: Prisma.providerOrderByWithRelationInput | Prisma.providerOrderByWithRelationInput[];
    cursor?: Prisma.providerWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProviderScalarFieldEnum | Prisma.ProviderScalarFieldEnum[];
};
export type providerFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.providerSelect<ExtArgs> | null;
    omit?: Prisma.providerOmit<ExtArgs> | null;
    include?: Prisma.providerInclude<ExtArgs> | null;
    where?: Prisma.providerWhereInput;
    orderBy?: Prisma.providerOrderByWithRelationInput | Prisma.providerOrderByWithRelationInput[];
    cursor?: Prisma.providerWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProviderScalarFieldEnum | Prisma.ProviderScalarFieldEnum[];
};
export type providerFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.providerSelect<ExtArgs> | null;
    omit?: Prisma.providerOmit<ExtArgs> | null;
    include?: Prisma.providerInclude<ExtArgs> | null;
    where?: Prisma.providerWhereInput;
    orderBy?: Prisma.providerOrderByWithRelationInput | Prisma.providerOrderByWithRelationInput[];
    cursor?: Prisma.providerWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProviderScalarFieldEnum | Prisma.ProviderScalarFieldEnum[];
};
export type providerCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.providerSelect<ExtArgs> | null;
    omit?: Prisma.providerOmit<ExtArgs> | null;
    include?: Prisma.providerInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.providerCreateInput, Prisma.providerUncheckedCreateInput>;
};
export type providerCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.providerCreateManyInput | Prisma.providerCreateManyInput[];
    skipDuplicates?: boolean;
};
export type providerCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.providerSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.providerOmit<ExtArgs> | null;
    data: Prisma.providerCreateManyInput | Prisma.providerCreateManyInput[];
    skipDuplicates?: boolean;
};
export type providerUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.providerSelect<ExtArgs> | null;
    omit?: Prisma.providerOmit<ExtArgs> | null;
    include?: Prisma.providerInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.providerUpdateInput, Prisma.providerUncheckedUpdateInput>;
    where: Prisma.providerWhereUniqueInput;
};
export type providerUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.providerUpdateManyMutationInput, Prisma.providerUncheckedUpdateManyInput>;
    where?: Prisma.providerWhereInput;
    limit?: number;
};
export type providerUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.providerSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.providerOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.providerUpdateManyMutationInput, Prisma.providerUncheckedUpdateManyInput>;
    where?: Prisma.providerWhereInput;
    limit?: number;
};
export type providerUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.providerSelect<ExtArgs> | null;
    omit?: Prisma.providerOmit<ExtArgs> | null;
    include?: Prisma.providerInclude<ExtArgs> | null;
    where: Prisma.providerWhereUniqueInput;
    create: Prisma.XOR<Prisma.providerCreateInput, Prisma.providerUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.providerUpdateInput, Prisma.providerUncheckedUpdateInput>;
};
export type providerDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.providerSelect<ExtArgs> | null;
    omit?: Prisma.providerOmit<ExtArgs> | null;
    include?: Prisma.providerInclude<ExtArgs> | null;
    where: Prisma.providerWhereUniqueInput;
};
export type providerDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.providerWhereInput;
    limit?: number;
};
export type provider$appointmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AppointmentSelect<ExtArgs> | null;
    omit?: Prisma.AppointmentOmit<ExtArgs> | null;
    include?: Prisma.AppointmentInclude<ExtArgs> | null;
    where?: Prisma.AppointmentWhereInput;
    orderBy?: Prisma.AppointmentOrderByWithRelationInput | Prisma.AppointmentOrderByWithRelationInput[];
    cursor?: Prisma.AppointmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AppointmentScalarFieldEnum | Prisma.AppointmentScalarFieldEnum[];
};
export type providerDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.providerSelect<ExtArgs> | null;
    omit?: Prisma.providerOmit<ExtArgs> | null;
    include?: Prisma.providerInclude<ExtArgs> | null;
};
